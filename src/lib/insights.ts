import { CheckIn, daysBack } from "./model";
export type Insight = { title: string; text: string; evidence: string[] };
export function weeklyInsights(
  rows: CheckIn[],
  enabled: boolean,
  today = new Date(),
): Insight[] {
  if (!enabled) return [];
  const dates = daysBack(7, today);
  const week = rows.filter((r) => dates.includes(r.date));
  if (week.length < 3)
    return [
      {
        title: "A little more time",
        text: "Add check-ins on at least three different days this week to see a reflection.",
        evidence: week.map((r) => `${r.date}: mood ${r.mood}/5`),
      },
    ];
  const average = week.reduce((sum, row) => sum + row.mood, 0) / week.length;
  const result = [
    {
      title: "Your week, in perspective",
      text: `You logged ${week.length} of 7 days. Your average mood was ${average.toFixed(1)} out of 5. This describes your entries, not a clinical assessment.`,
      evidence: week.map((r) => `${r.date}: mood ${r.mood}/5`),
    },
  ];
  const sleep = week.filter((r) => r.sleepHours !== null);
  if (sleep.length >= 3)
    result.push({
      title: "Space to reflect on rest",
      text: `Across ${sleep.length} entries with sleep recorded, you logged an average of ${(sleep.reduce((s, r) => s + r.sleepHours!, 0) / sleep.length).toFixed(1)} hours. Is there a routine you would like to reflect on?`,
      evidence: sleep.map((r) => `${r.date}: sleep ${r.sleepHours} hours`),
    });
  return result;
}
