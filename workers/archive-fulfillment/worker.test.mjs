import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import worker, { attemptDelivery } from './worker.mjs';

const fixtureSecret = 'whsec_unit_fixture';
const id = 'cs_test_ArchiveTest5';
const fixtureLink = 'plink_fixture';
const recipient = 'buyer@example.test';

function sandbox() {
  const sql = new DatabaseSync(':memory:');
  sql.exec(readFileSync(new URL('./migrations/0001_orders.sql', import.meta.url), 'utf8'));
  const db = {
    prepare(query) {
      return { bind(...args) {
        return {
          first: async () => sql.prepare(query).get(...args) ?? null,
          run: async () => sql.prepare(query).run(...args),
          all: async () => ({ results: sql.prepare(query).all(...args) }),
        };
      } };
    },
  };
  return {
    sql,
    env: { ORDERS: db, STRIPE_MODE: 'test', STRIPE_SIGNING_SECRET: fixtureSecret, STRIPE_LINK_ID: fixtureLink,
      TEST_RECIPIENT: recipient, MAIL_FROM: 'archive@example.test', RESEND_API_KEY: 'not-a-real-key',
      ARCHIVE_LINKS_JSON: JSON.stringify({ 5: 'https://youtu.be/ABCDEFGHIJK' }) },
  };
}

function checkout(overrides = {}) {
  return {
    object: 'checkout.session', id, livemode: false, payment_link: fixtureLink, payment_status: 'paid',
    mode: 'payment', currency: 'jpy', amount_total: 1500, customer_email: null, customer_details: { email: recipient },
    custom_fields: [{ type: 'dropdown', label: { custom: '購入する回（1回につき1,500円）' },
      dropdown: { value: 'opaque', options: [{ value: 'opaque', label: '第5回｜負けた者は、どこへ消えたのか' }] } }],
    ...overrides,
  };
}

function request(session, type = 'checkout.session.completed', secret = fixtureSecret) {
  const timestamp = Math.floor(Date.now() / 1000);
  const data = JSON.stringify({ type, livemode: session.livemode, data: { object: session } });
  const digest = createHmac('sha256', secret).update(`${timestamp}.${data}`).digest('hex');
  return new Request('https://example.test/stripe', { method: 'POST', body: data, headers: { 'stripe-signature': `t=${timestamp},v1=${digest}` } });
}

// Leave background delivery to the injected provider in tests.
async function record(db, req) {
  const waiters = [];
  const result = await worker.fetch(req, { ...db.env, MAIL_FROM: undefined }, { waitUntil: task => waiters.push(task) });
  await Promise.all(waiters);
  return result;
}

const get = db => db.sql.prepare('SELECT * FROM archive_orders').get();
const attemptWhenDue = (db, send) => attemptDelivery(db.env, id, send, get(db).next_attempt_at);

test('invalid signatures, foreign links, unpaid and asynchronous failures never send', async () => {
  const db = sandbox();
  const cases = [
    [request(checkout(), undefined, 'wrong'), 400],
    [request(checkout({ payment_link: 'plink_other' })), 204],
    [request(checkout({ payment_status: 'unpaid' })), 204],
    [request(checkout(), 'checkout.session.async_payment_failed'), 204],
    [request(checkout({ livemode: true })), 204],
    [request(checkout({ customer_details: { email: 'other@example.test' } })), 204],
  ];
  for (const [req, status] of cases) assert.equal((await record(db, req)).status, status);
  assert.equal(get(db), undefined);
});

test('a paid order is not acknowledged to Stripe when durable recording fails', async () => {
  const { env } = sandbox();
  const response = await worker.fetch(request(checkout()), {
    ...env,
    ORDERS: { prepare() { throw new Error('database unavailable'); } },
  }, { waitUntil() { assert.fail('must not start delivery without a record'); } });
  assert.equal(response.status, 503);
});

test('concurrent paid and asynchronous notifications claim one send of the correct archive', async () => {
  const db = sandbox();
  await Promise.all([record(db, request(checkout())), record(db, request(checkout(), 'checkout.session.async_payment_succeeded'))]);
  assert.equal(get(db).round, 5);
  let sends = 0;
  const send = async (_url, options) => {
    sends++;
    const body = JSON.parse(options.body);
    assert.equal(options.headers['Idempotency-Key'], `maekawa-archive-test/${id}`);
    assert.deepEqual(body.to, [recipient]);
    assert.match(body.subject, /^【テスト】.*第5回/);
    assert.match(body.html, /<a href="https:\/\/youtu\.be\/ABCDEFGHIJK">第5回のアーカイブを視聴する<\/a>/);
    return Response.json({ id: 'delivery_id' });
  };
  await Promise.all([attemptWhenDue(db, send), attemptWhenDue(db, send)]);
  await record(db, request(checkout()));
  await attemptWhenDue(db, send);
  assert.equal(sends, 1);
  assert.equal(get(db).status, 'accepted');
  assert.equal(get(db).provider_id, 'delivery_id');
});

test('uncertain provider response is retried with identical key and frozen payload', async () => {
  const db = sandbox();
  await record(db, request(checkout()));
  const calls = [];
  const send = async (_url, options) => {
    calls.push([options.headers['Idempotency-Key'], options.body]);
    if (calls.length === 1) throw new Error('connection ended after provider accepted');
    return Response.json({ id: 'same_delivery_id' });
  };
  await attemptWhenDue(db, send);
  assert.equal(get(db).status, 'queued');
  db.env.ARCHIVE_LINKS_JSON = '{"5":"https://youtu.be/ZYXWVUTSRQP"}';
  await attemptDelivery(db.env, id, send, get(db).next_attempt_at);
  assert.deepEqual(calls[0], calls[1]);
  assert.equal(get(db).status, 'accepted');
});

test('expired provider deduplication window routes to review without another send', async () => {
  const db = sandbox();
  await record(db, request(checkout()));
  await attemptWhenDue(db, async () => new Response(null, { status: 500 }));
  await attemptDelivery(db.env, id, async () => assert.fail('must not send again'), get(db).first_attempt_at + 24 * 3600);
  assert.equal(get(db).status, 'needs_review');
  assert.equal(get(db).reason, 'retry_window_expired');
});

test('missing link waits for release, invalid selection is recorded for review', async () => {
  const db = sandbox();
  db.env.ARCHIVE_LINKS_JSON = '{}';
  await record(db, request(checkout()));
  await attemptWhenDue(db, async () => assert.fail('no link yet'));
  assert.equal(get(db).status, 'awaiting_archive');
  db.env.ARCHIVE_LINKS_JSON = '{"5":"https://youtu.be/ABCDEFGHIJK"}';
  await attemptDelivery(db.env, id, async () => Response.json({ id: 'release_delivery' }), get(db).next_attempt_at);
  assert.equal(get(db).status, 'accepted');

  const invalid = sandbox();
  await record(invalid, request(checkout({ custom_fields: [] })));
  assert.equal(get(invalid).status, 'needs_review');
  assert.equal(get(invalid).reason, 'purchase_round_unrecognized');
});
