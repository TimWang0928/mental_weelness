export type CheckIn = {
  date: string;
  mood: number;
  stress: number | null;
  sleepHours: number | null;
  activity: string;
  updatedAt: string;
  demo: number;
};
export type Journal = {
  id: string;
  date: string;
  text: string;
  updatedAt: string;
  demo: number;
};
export type Consent = {
  id: string;
  timestamp: string;
  purpose: string;
  decision: number;
};
export type Snapshot = {
  checkIns: CheckIn[];
  journals: Journal[];
  consent: Consent[];
  accepted: boolean;
  summaries: boolean;
};
export const emptySnapshot: Snapshot = {
  checkIns: [],
  journals: [],
  consent: [],
  accepted: false,
  summaries: true,
};
export const activities = [
  "Walk",
  "Exercise",
  "Study",
  "Social time",
  "Rest",
  "Creative time",
];
export const moods = ["Very low", "Low", "Okay", "Good", "Very good"];
export function dayKey(date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
export function daysBack(count: number, today = new Date()): string[] {
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(today);
    d.setDate(d.getDate() - count + 1 + i);
    return dayKey(d);
  });
}
export function prettyDate(value: string): string {
  return new Date(`${value}T12:00:00`).toLocaleDateString("en-CA", {
    month: "short",
    day: "numeric",
  });
}
export function uid(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;
}
export function validateCheckIn(row: CheckIn): void {
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(row.date) ||
    dayKey(new Date(`${row.date}T12:00:00`)) !== row.date
  )
    throw new Error("Choose a valid date.");
  if (!Number.isInteger(row.mood) || row.mood < 1 || row.mood > 5)
    throw new Error("Choose your mood before saving.");
  if (
    row.stress !== null &&
    (!Number.isInteger(row.stress) || row.stress < 1 || row.stress > 5)
  )
    throw new Error("Stress must be between 1 and 5.");
  if (
    row.sleepHours !== null &&
    (!Number.isFinite(row.sleepHours) ||
      row.sleepHours < 0 ||
      row.sleepHours > 24)
  )
    throw new Error("Enter sleep hours between 0 and 24, or leave it blank.");
  if (row.activity && !activities.includes(row.activity))
    throw new Error("Choose an activity from the list.");
}
