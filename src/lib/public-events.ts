import { realSessions, taroboNights } from "./salon-schedule";

export type Venue = {
  name: string;
  postalCode?: string;
  addressRegion: string;
  addressLocality: string;
  streetAddress: string;
  sourceUrl: string;
};

// Addresses checked against the venue operators; Tarobo matches the published invitation.
const venues: Record<string, Venue> = {
  "SATSUKI-RO": {
    name: "SATSUKI-RO", postalCode: "527-0012", addressRegion: "滋賀県", addressLocality: "東近江市", streetAddress: "八日市本町9番19号",
    sourceUrl: "https://yokaichi-tmo.com/satsuki-ro/",
  },
  "太子ホール": {
    name: "太子ホール", postalCode: "527-0029", addressRegion: "滋賀県", addressLocality: "東近江市", streetAddress: "八日市町12-12",
    sourceUrl: "https://www.taishihall.com/access",
  },
  "太郎坊自治会館": {
    name: "太郎坊自治会館", addressRegion: "滋賀県", addressLocality: "東近江市", streetAddress: "小脇町646-1",
    sourceUrl: "https://maekawashikan.jp/tarobo#access",
  },
};

export function getVenue(name?: string): Venue | undefined {
  return name ? venues[name] : undefined;
}

export function venueAddress(venue: Venue): string {
  return `${venue.addressRegion}${venue.addressLocality}${venue.streetAddress}`;
}

export const taroboReservationUrl = "https://docs.google.com/forms/d/e/1FAIpQLScXdpANbQJ45To8J8ERh3Kih2fSwkp9AJq8Y3rOq94RKIScbA/viewform";

// Confirmed by the operator; the original booking start datetime is unknown.
export const eventOrganizer = { name: "前川史観研究所" };

export type PublicEvent = {
  slug: string;
  kind: "real" | "tarobo";
  isoDate: string;
  title: string;
  description: string;
  startTime: string;
  endTime: string;
  venue: Venue;
  feeYen: number;
  image: string;
  parentPath: string;
  parentName: string;
};

// Begin the dated-page archive with the events published in this SEO update.
// Once a date passes its URL remains available; only its booking controls close.
const firstDatedPage = "2026-11-15";

export const publicEvents: PublicEvent[] = [
  ...realSessions.flatMap((session): PublicEvent[] => {
    const venue = getVenue(session.venue);
    if (session.isoDate < firstDatedPage || !venue || !session.endTime || session.feeYen === undefined || !session.registrationViaLine) return [];
    return [{
      slug: `real-${session.isoDate}`, kind: "real", isoDate: session.isoDate,
      title: `${session.title}${session.theme ? `｜${session.theme}` : ""}`,
      description: session.note, startTime: session.startTime, endTime: session.endTime,
      venue, feeYen: session.feeYen, image: "/profile.png", parentPath: "/real", parentName: "会場講座",
    }];
  }),
  ...taroboNights.filter((night) => night.isoDate >= firstDatedPage).map((night): PublicEvent => ({
    slug: `tarobo-${night.isoDate}`, kind: "tarobo", isoDate: night.isoDate,
    title: `天狗の山のひみつ ${night.number}｜${night.title}`,
    description: `${night.subtitle}。前川真司が語る、太郎坊さん、三夜の謎とき。予約優先・当日受付もできます。`,
    startTime: "17:30", endTime: "19:30", venue: venues["太郎坊自治会館"], feeYen: 0,
    image: "/tarobo-three-nights.jpg", parentPath: "/tarobo", parentName: "天狗の山のひみつ",
  })),
];

export function getPublicEventByDate(kind: PublicEvent["kind"], isoDate: string) {
  return publicEvents.find((event) => event.kind === kind && event.isoDate === isoDate);
}

export function isEventBookingOpen(event: PublicEvent, now = new Date()): boolean {
  return now.getTime() < new Date(`${event.isoDate}T${event.endTime}:00+09:00`).getTime();
}
