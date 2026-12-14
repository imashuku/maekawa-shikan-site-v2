export type RegistrationState =
  | "draft"
  | "open"
  | "full"
  | "closed"
  | "completed";

type RegistrationPolicy = {
  status: Exclude<RegistrationState, "completed">;
  opensAt: string;
  closesAt: string;
};

export const REAL_EVENT_POLICIES: Record<string, RegistrationPolicy> = {
  "2026-08-27": {
    status: "open",
    opensAt: "2026-07-30T00:00:00+09:00",
    closesAt: "2026-08-27T18:30:00+09:00",
  },
  "2026-09-30": {
    status: "full",
    opensAt: "2026-07-30T00:00:00+09:00",
    closesAt: "2026-09-30T18:30:00+09:00",
  },
  // 日程告知のみ。会計イベント・申込条件を確認してから受付を開く。
  "2026-10-28": {
    status: "draft",
    opensAt: "2026-10-01T00:00:00+09:00",
    closesAt: "2026-10-28T18:30:00+09:00",
  },
  "2026-11-26": {
    status: "draft",
    opensAt: "2026-10-01T00:00:00+09:00",
    closesAt: "2026-11-26T18:30:00+09:00",
  },
  "2026-12-23": {
    status: "draft",
    opensAt: "2026-10-01T00:00:00+09:00",
    closesAt: "2026-12-23T18:30:00+09:00",
  },
  "2027-01-28": {
    status: "draft",
    opensAt: "2026-12-24T00:00:00+09:00",
    closesAt: "2027-01-28T18:30:00+09:00",
  },
  "2027-02-25": {
    status: "draft",
    opensAt: "2026-12-24T00:00:00+09:00",
    closesAt: "2027-02-25T18:30:00+09:00",
  },
  "2027-03-25": {
    status: "draft",
    opensAt: "2026-12-24T00:00:00+09:00",
    closesAt: "2027-03-25T18:30:00+09:00",
  },
  "2027-04-29": {
    status: "draft",
    opensAt: "2026-12-24T00:00:00+09:00",
    closesAt: "2027-04-29T18:30:00+09:00",
  },
  "2027-05-27": {
    status: "draft",
    opensAt: "2026-12-24T00:00:00+09:00",
    closesAt: "2027-05-27T18:30:00+09:00",
  },
};

export function getRegistrationState(
  eventDate: string,
  now = new Date(),
): RegistrationState {
  const policy = REAL_EVENT_POLICIES[eventDate];
  if (!policy) return "draft";
  if (now < new Date(policy.opensAt)) return "draft";
  if (now > new Date(policy.closesAt)) return "completed";
  return policy.status;
}

export function listOpenRegistrationDates(now = new Date()): string[] {
  return Object.keys(REAL_EVENT_POLICIES)
    .filter((date) => getRegistrationState(date, now) === "open")
    .sort();
}

export function listFullRegistrationDates(now = new Date()): string[] {
  return Object.keys(REAL_EVENT_POLICIES)
    .filter((date) => getRegistrationState(date, now) === "full")
    .sort();
}
