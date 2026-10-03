import db from "@/lib/db";
import {
  getRegistrationState,
  listFullRegistrationDates,
  listOpenRegistrationDates,
} from "@/lib/event-policy";
import { realSessions } from "@/lib/salon-schedule";

export type PublicRealEvent = {
  id: number;
  name: string;
  event_date: string;
  venue: string;
  notes: string | null;
};

export async function getOpenRealEvent(
  now = new Date(),
): Promise<PublicRealEvent | null> {
  const openDates = listOpenRegistrationDates(now);
  const dates = openDates.length > 0 ? openDates : listFullRegistrationDates(now);
  if (dates.length === 0) return null;

  const placeholders = dates.map(() => "?").join(", ");
  const result = await db.execute({
    sql: `SELECT id, name, event_date, venue, notes
          FROM events
          WHERE event_date IN (${placeholders})
          ORDER BY event_date ASC
          LIMIT 1`,
    args: dates,
  });

  const event = result.rows[0] as unknown as PublicRealEvent | undefined;
  const state = event ? getRegistrationState(String(event.event_date), now) : null;
  if (!event || (state !== "open" && state !== "full")) {
    return null;
  }

  const scheduledSession = realSessions.find(
    (session) => session.isoDate === String(event.event_date),
  );

  return {
    id: Number(event.id),
    name: String(event.name),
    event_date: String(event.event_date),
    venue: String(event.venue),
    notes: scheduledSession?.theme
      ? [scheduledSession.theme, scheduledSession.note]
          .filter(Boolean)
          .join("　")
      : event.notes == null
        ? null
        : String(event.notes),
  };
}
