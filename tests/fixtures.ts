import { activities, CheckIn, daysBack } from "../src/lib/model";

export function fixture(today = new Date()): CheckIn[] {
  const mood = [2, 3, 3, 4, 3, 4, 4, 3, 4, 3, 5, 4, 4, 5];
  return daysBack(14, today).map((date, i) => ({
    date,
    mood: mood[i],
    stress: [4, 3, 3, 2, 3, 2, 2][i % 7],
    sleepHours: [6, 7, 7.5, 8, 6.5, 8, 8.5][i % 7],
    activity: activities[i % activities.length],
    updatedAt: new Date().toISOString(),
    demo: 1,
  }));
}
