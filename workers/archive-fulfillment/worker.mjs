import Stripe from 'stripe';
import { onlineSessions } from '../../src/lib/salon-schedule.ts';

const stripe = new Stripe('signature-verification-only');
const stripeCrypto = Stripe.createSubtleCryptoProvider();
const checkoutEvents = new Set(['checkout.session.completed', 'checkout.session.async_payment_succeeded']);
const roundFieldLabel = '購入する回（1回につき1,500円）';
const retryWindow = 23 * 60 * 60;
const maxBodySize = 128 * 1024;
const support = 'info@maekawashikan.jp';

const seconds = () => Math.floor(Date.now() / 1000);
const safeEmail = email => typeof email === 'string' && email.length <= 254 && /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email);

function roundFromCheckout(session) {
  const fields = session.custom_fields?.filter(field => field.type === 'dropdown' && field.label?.custom === roundFieldLabel);
  if (fields?.length !== 1) return null;
  const dropdown = fields[0].dropdown;
  if (!dropdown?.value) return null;
  const matches = dropdown.options?.filter(option => option.value === dropdown.value);
  if (matches?.length !== 1) return null;
  const index = onlineSessions.findIndex((item, i) => matches[0].label === `第${i + 1}回｜${item.title}`);
  return index < 0 ? null : index + 1;
}

function escapeHtml(text) {
  return text.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

function mailForOrder(order, url, env) {
  const round = `第${order.round}回`;
  const subject = `近江にみちびかれて ${round}の視聴案内`;
  const intro = 'オンライン歴史ラウンジ「近江にみちびかれて」の単発チケットをご購入いただき、ありがとうございます。';
  const lesson = `${round}「${onlineSessions[order.round - 1].title}」のアーカイブをご覧いただけます。`;
  const label = `${round}のアーカイブを視聴する`;
  const access = '会員登録やログインは不要です。限定公開のため、リンクの転送・共有はご遠慮ください。';
  const help = '動画が開けない場合は、このメールにご返信ください。';
  const signature = '近江にみちびかれて 事務局';
  return JSON.stringify({
    from: env.MAIL_FROM,
    to: [order.recipient],
    reply_to: support,
    subject: env.STRIPE_MODE === 'test' ? `【テスト】${subject}` : subject,
    html: `<p>${intro}<br>${escapeHtml(lesson)}</p><p><a href="${escapeHtml(url)}">${label}</a></p><p>${access}<br>${help}</p><p>${signature}</p>`,
    text: `${intro}\n${lesson}\n\n${label}\n${url}\n\n${access}\n${help}\n\n${signature}`,
    tags: [{ name: 'stripe_session', value: order.session_id }],
  });
}

function archiveForRound(env, round) {
  const links = JSON.parse(env.ARCHIVE_LINKS_JSON);
  const url = links[round];
  if (url === undefined) return null;
  if (typeof url !== 'string' || !/^https:\/\/youtu\.be\/[A-Za-z0-9_-]{11}$/.test(url)) throw new Error('invalid_archive_url');
  return url;
}

async function sendMail(env, order, fetcher) {
  if (env.STRIPE_MODE === 'test' && order.recipient !== env.TEST_RECIPIENT) return { reason: 'test_recipient_not_allowed', retry: false };
  try {
    const response = await fetcher('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `maekawa-archive-${env.STRIPE_MODE}/${order.session_id}`,
      },
      body: order.mail_payload,
      signal: AbortSignal.timeout(12000),
    });
    if (!response.ok) {
      return { reason: `mail_http_${response.status}`, retry: response.status >= 500 || [408, 409, 429].includes(response.status) };
    }
    const result = await response.json();
    return typeof result.id === 'string' && result.id.length > 0
      ? { id: result.id }
      : { reason: 'mail_response_missing_id', retry: true };
  } catch {
    return { reason: 'mail_connection_uncertain', retry: true };
  }
}

export async function attemptDelivery(env, sessionId, fetcher = fetch, now = seconds()) {
  const db = env.ORDERS;
  const order = await db.prepare(`SELECT * FROM archive_orders WHERE session_id = ?
    AND status IN ('queued','awaiting_archive','sending') AND next_attempt_at <= ?`).bind(sessionId, now).first();
  if (!order) return;

  if (order.first_attempt_at !== null && now >= order.first_attempt_at + retryWindow) {
    await db.prepare(`UPDATE archive_orders SET status='needs_review', reason='retry_window_expired', updated_at=?
      WHERE session_id=? AND attempts=? AND status=? AND next_attempt_at <= ?`)
      .bind(now, sessionId, order.attempts, order.status, now).run();
    console.error('archive_order_needs_review', sessionId, 'retry_window_expired');
    return;
  }

  if (!env.RESEND_API_KEY || !env.MAIL_FROM || !env.ARCHIVE_LINKS_JSON) {
    await db.prepare(`UPDATE archive_orders SET reason='mail_configuration_missing', next_attempt_at=?, updated_at=?
      WHERE session_id=? AND attempts=? AND status=? AND next_attempt_at <= ?`)
      .bind(now + 60, now, sessionId, order.attempts, order.status, now).run();
    console.error('archive_order_waiting_for_mail_config', sessionId);
    return;
  }

  let payload = order.mail_payload;
  if (!payload) {
    const url = archiveForRound(env, order.round);
    if (!url) {
      await db.prepare(`UPDATE archive_orders SET status='awaiting_archive', reason='archive_not_registered', next_attempt_at=?, updated_at=?
        WHERE session_id=? AND attempts=0 AND status IN ('queued','awaiting_archive')`)
        .bind(now + 3600, now, sessionId).run();
      return;
    }
    payload = mailForOrder(order, url, env);
  }

  // One compare-and-set claim per order. Keep the payload identical for provider retries.
  const claimed = await db.prepare(`UPDATE archive_orders SET status='sending', attempts=attempts+1,
    first_attempt_at=COALESCE(first_attempt_at, ?), next_attempt_at=?, mail_payload=COALESCE(mail_payload, ?), updated_at=?
    WHERE session_id=? AND attempts=? AND status IN ('queued','awaiting_archive','sending') AND next_attempt_at <= ?
    RETURNING *`).bind(now, now + 120, payload, now, sessionId, order.attempts, now).first();
  if (!claimed) return;

  const result = await sendMail(env, claimed, fetcher);
  if (result.id) {
    await db.prepare(`UPDATE archive_orders SET status='accepted', reason=NULL, provider_id=?, mail_payload=NULL, recipient=NULL, updated_at=?
      WHERE session_id=? AND attempts=? AND status='sending'`).bind(result.id, now, sessionId, claimed.attempts).run();
    console.log('archive_order_accepted', sessionId);
    return;
  }

  const state = result.retry ? 'queued' : 'needs_review';
  const retryDelay = Math.min(60 * 2 ** Math.min(claimed.attempts, 6), 3600);
  await db.prepare(`UPDATE archive_orders SET status=?, reason=?, next_attempt_at=?, updated_at=?
    WHERE session_id=? AND attempts=? AND status='sending'`)
    .bind(state, result.reason, now + retryDelay, now, sessionId, claimed.attempts).run();
  console.error('archive_order_mail_error', sessionId, state, result.reason);
}

async function verifyEvent(request, secret) {
  const signature = request.headers.get('stripe-signature');
  if (!signature || !request.body) return null;
  const reader = request.body.getReader();
  const buffer = new Uint8Array(maxBodySize);
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    if (size + value.length > maxBodySize) {
      await reader.cancel();
      return null;
    }
    buffer.set(value, size);
    size += value.length;
  }
  try {
    return await stripe.webhooks.constructEventAsync(buffer.subarray(0, size), signature, secret, 300, stripeCrypto);
  } catch {
    return null;
  }
}

async function handleWebhook(request, env, ctx) {
  if (!request.headers.has('stripe-signature')) return new Response('Invalid webhook', { status: 400 });
  if (!env.STRIPE_SIGNING_SECRET || !env.STRIPE_LINK_ID || !['test', 'live'].includes(env.STRIPE_MODE)) {
    return new Response('Unavailable', { status: 503 });
  }
  const event = await verifyEvent(request, env.STRIPE_SIGNING_SECRET);
  if (!event) return new Response('Invalid webhook', { status: 400 });
  if (!checkoutEvents.has(event.type) || event.livemode !== (env.STRIPE_MODE === 'live')) return new Response(null, { status: 204 });
  const session = event.data?.object;
  if (session?.object !== 'checkout.session' || session.payment_link !== env.STRIPE_LINK_ID || session.payment_status !== 'paid') {
    return new Response(null, { status: 204 });
  }
  const idMode = env.STRIPE_MODE === 'live' ? 'live' : 'test';
  if (typeof session.id !== 'string' || !new RegExp(`^cs_${idMode}_[a-zA-Z0-9]+$`).test(session.id) || session.livemode !== event.livemode) {
    return new Response('Invalid session', { status: 400 });
  }

  const round = roundFromCheckout(session);
  const email = session.customer_details?.email ?? session.customer_email;
  const recipient = safeEmail(email) ? email : null;
  if (env.STRIPE_MODE === 'test' && recipient !== env.TEST_RECIPIENT) return new Response(null, { status: 204 });
  let reason = null;
  if (session.mode !== 'payment' || session.currency !== 'jpy' || session.amount_total !== 1500) reason = 'unexpected_payment';
  else if (!round) reason = 'purchase_round_unrecognized';
  else if (!recipient) reason = 'recipient_missing';

  const now = seconds();
  await env.ORDERS.prepare(`INSERT INTO archive_orders
    (session_id, round, recipient, status, reason, next_attempt_at, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT(session_id) DO NOTHING`)
    .bind(session.id, round, recipient, reason ? 'needs_review' : 'queued', reason, now, now, now).run();
  if (reason) console.error('archive_order_needs_review', session.id, reason);
  else ctx.waitUntil(attemptDelivery(env, session.id).catch(() => console.error('archive_attempt_failed', session.id)));
  return Response.json({ received: true });
}

const worker = {
  async fetch(request, env, ctx) {
    if (new URL(request.url).pathname !== '/stripe') return new Response(null, { status: 404 });
    if (request.method !== 'POST') return new Response(null, { status: 405, headers: { Allow: 'POST' } });
    try {
      return await handleWebhook(request, env, ctx);
    } catch {
      // Stripe retries when a paid checkout has not been durably recorded.
      console.error('archive_webhook_not_recorded');
      return new Response('Please retry', { status: 503 });
    }
  },

  async scheduled(_event, env) {
    const due = await env.ORDERS.prepare(`SELECT session_id FROM archive_orders
      WHERE status IN ('queued','awaiting_archive','sending') AND next_attempt_at <= ?
      ORDER BY next_attempt_at LIMIT 20`).bind(seconds()).all();
    // Sequential sends avoid provider rate limits and concurrent capacity spikes.
    for (const { session_id: sessionId } of due.results) {
      await attemptDelivery(env, sessionId).catch(() => console.error('archive_attempt_failed', sessionId));
    }
  },
};

export default worker;
