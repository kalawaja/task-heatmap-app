import type { Day } from "../types";
import { getCompletionRate } from "./heatmap";
import { dateKey } from "./storage";

export function getCurrentStreak(getDay: (dateStr: string) => Day): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  let streak = 0;
  let d = new Date(today);
  for (let i = 0; i < 365; i++) {
    const dateStr = dateKey(d);
    const day = getDay(dateStr);
    const rate = getCompletionRate(day);
    if (day.tasks.length === 0) {
      if (i === 0) return 0;
      break;
    }
    if (rate !== 1) break;
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}
