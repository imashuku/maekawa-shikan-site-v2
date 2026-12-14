import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "@/app/components/OptimizedImage";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import JsonLd from "@/app/components/JsonLd";
import { publicEvents, isEventBookingOpen, taroboReservationUrl, venueAddress, eventOrganizer } from "@/lib/public-events";
import { buildMetadata, SITE_URL } from "@/lib/metadata";
import { entityIds } from "@/lib/structured-data";
import { formatSessionDate } from "@/lib/salon-schedule";
import { realLineRegistrationUrl } from "@/content/site";

export const revalidate = 300;

export function generateStaticParams() {
  return publicEvents.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = publicEvents.find((item) => item.slug === slug);
  if (!event) return {};
  return buildMetadata({ title: `${formatSessionDate(event.isoDate)}｜${event.title}`, description: `${event.startTime}〜${event.endTime}、${event.venue.name}で開催。${event.description}`, path: `/events/${event.slug}` });
}

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = publicEvents.find((item) => item.slug === slug);
  if (!event) notFound();
  const bookingOpen = isEventBookingOpen(event);
  const url = `${SITE_URL}/events/${event.slug}`;

  return <>
    <Breadcrumbs items={[{ name: "トップ", path: "/" }, { name: event.parentName, path: event.parentPath }, { name: formatSessionDate(event.isoDate), path: `/events/${event.slug}` }]} />
    <JsonLd data={{
      "@context": "https://schema.org", "@type": "Event", "@id": `${url}#event`,
      name: event.title, description: event.description, url,
      startDate: `${event.isoDate}T${event.startTime}:00+09:00`,
      endDate: `${event.isoDate}T${event.endTime}:00+09:00`,
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      image: [`${SITE_URL}${event.image}`],
      isAccessibleForFree: event.feeYen === 0,
      location: { "@type": "Place", name: event.venue.name, address: {
        "@type": "PostalAddress", addressCountry: "JP", addressRegion: event.venue.addressRegion,
        addressLocality: event.venue.addressLocality, streetAddress: event.venue.streetAddress,
        ...(event.venue.postalCode ? { postalCode: event.venue.postalCode } : {}),
      } },
      performer: { "@type": "Person", "@id": entityIds.person, name: "前川真司", url: `${SITE_URL}/profile` },
      organizer: { "@type": "Organization", "@id": `${SITE_URL}/#event-organizer`, name: eventOrganizer.name, url: SITE_URL },
      ...(bookingOpen ? { offers: { "@type": "Offer", price: event.feeYen, priceCurrency: "JPY", url: `${url}#reserve`, availability: "https://schema.org/InStock" } } : {}),
    }} />
    <article className="mx-auto max-w-4xl px-5 py-12 md:py-20">
      <p className="text-sm font-bold text-kokihi">{event.parentName}｜開催日別のご案内</p>
      <p className="mt-5 font-serif text-2xl font-bold text-ai">{formatSessionDate(event.isoDate)}</p>
      <h1 className="mt-4 text-3xl font-bold leading-snug md:text-4xl">{event.title}</h1>
      <p className="mt-6 leading-8">{event.description}</p>
      <div className="mt-8 flex items-center gap-5 border-y border-sumi/15 py-6">
        <Image src="/profile.png" alt="前川真司" width={80} height={100} sizes="80px" className="h-24 w-20 object-cover" />
        <div><p className="text-sm text-sumi/80">語り手</p><Link href="/profile" className="mt-1 inline-block font-bold text-ai underline underline-offset-4">前川真司のプロフィール</Link></div>
      </div>
      <section aria-labelledby="event-details" className="mt-10">
        <h2 id="event-details" className="text-2xl font-bold">開催概要</h2>
        <dl className="mt-5 grid grid-cols-[4em_1fr] gap-x-5 gap-y-4 border border-sumi/15 bg-white p-6 text-sm leading-7 sm:grid-cols-[6em_1fr]">
          <dt className="font-bold">日時</dt><dd><time dateTime={`${event.isoDate}T${event.startTime}:00+09:00`}>{formatSessionDate(event.isoDate)} {event.startTime}〜{event.endTime}</time></dd>
          <dt className="font-bold">会場</dt><dd>{event.venue.name}</dd>
          <dt className="font-bold">住所</dt><dd>{event.venue.postalCode && <>〒{event.venue.postalCode}<br /></>}{venueAddress(event.venue)}</dd>
          <dt className="font-bold">参加費</dt><dd>{event.feeYen === 0 ? "無料" : `${event.feeYen.toLocaleString("ja-JP")}円`}</dd>
          <dt className="font-bold">主催</dt><dd>{eventOrganizer.name}</dd>
        </dl>
        <p className="mt-4 text-sm leading-7"><a href={event.venue.sourceUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-ai underline underline-offset-4">会場・アクセスの案内を見る<span className="sr-only">（新しいタブ）</span></a></p>
      </section>
      <section id="reserve" aria-labelledby="event-reservation" className="mt-10 scroll-mt-24 border-l-4 border-kokihi bg-paper p-6 md:p-8">
        <h2 id="event-reservation" className="text-2xl font-bold">参加方法</h2>
        {bookingOpen ? <>
          <p className="mt-4 font-bold text-ai">申込受付中</p>
          <p className="mt-4 leading-8">{event.kind === "tarobo" ? "予約優先で、当日受付もできます。ご予約は以下のフォームからお願いします。" : "公式LINEでお申し込みください。運営からの返信をもって参加確定となります。"}</p>
          <a href={event.kind === "tarobo" ? taroboReservationUrl : realLineRegistrationUrl(event.isoDate)} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-12 items-center bg-ai px-6 py-3 font-bold text-white">{event.kind === "tarobo" ? "予約フォームを開く" : "LINEで参加を申し込む"}<span className="sr-only">（新しいタブ）</span></a>
        </> : <p className="mt-4 leading-8">この開催日の受付は終了しました。<Link href={event.parentPath} className="font-bold text-ai underline underline-offset-4">今後の講座の案内</Link>をご覧ください。</p>}
      </section>
      <p className="mt-10"><Link href={event.parentPath} className="font-bold text-ai underline underline-offset-4">{event.parentName}の全体案内へ戻る →</Link></p>
    </article>
  </>;
}
