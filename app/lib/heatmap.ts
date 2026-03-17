import type { Day } from "../types";

export function getCompletionRate(day: Day): number | null {
  const total = day.tasks.length;
  if (total === 0) return null;
  const completed = day.tasks.filter((t) => t.completed).length;
  return completed / total;
}

/** 0 = no tasks, 1 = 0%, 2 = 1-30%, 3 = 30-70%, 4 = 70-99%, 5 = 100% */
export function getLevel(day: Day): 0 | 1 | 2 | 3 | 4 | 5 {
  const total = day.tasks.length;
  if (total === 0) return 0;
  const rate = getCompletionRate(day)!;
  if (rate === 0) return 1;
  if (rate <= 0.3) return 2;
  if (rate <= 0.7) return 3;
  if (rate < 1) return 4;
  return 5;
}

/** Contribution level 0–5: 0 = no tasks, 1 = 0%, 2 = 1–49%, 3 = 50%, 4 = 51–99%, 5 = 100% */
export function getContributionLevel(day: Day): 0 | 1 | 2 | 3 | 4 | 5 {
  const total = day.tasks.length;
  if (total === 0) return 0;
  const rate = getCompletionRate(day)!;
  if (rate === 0) return 1;
  if (rate < 0.5) return 2;
  if (rate === 0.5) return 3;
  if (rate < 1) return 4;
  return 5;
}

/** 0 = empty, 1 = red (0%), 2 = orange (1–49%), 3 = yellow (50%), 4–5 = green shades (51%+) */
export function getContributionColorClass(level: 0 | 1 | 2 | 3 | 4 | 5): string {
  switch (level) {
    case 0:
      return "bg-zinc-100 dark:bg-zinc-800/60";
    case 1:
      return "bg-red-500 dark:bg-red-600";
    case 2:
      return "bg-orange-500 dark:bg-orange-500";
    case 3:
      return "bg-yellow-500 dark:bg-yellow-500";
    case 4:
      return "bg-emerald-400 dark:bg-emerald-600";
    case 5:
      return "bg-emerald-700 dark:bg-emerald-500";
    default:
      return "bg-zinc-100 dark:bg-zinc-800/60";
  }
}

export function getLevelColorClass(level: 0 | 1 | 2 | 3 | 4 | 5): string {
  switch (level) {
    case 0:
      return "bg-zinc-200 dark:bg-zinc-700/50";
    case 1:
      return "bg-red-500 dark:bg-red-600";
    case 2:
      return "bg-orange-500 dark:bg-orange-500";
    case 3:
      return "bg-yellow-500 dark:bg-yellow-500";
    case 4:
      return "bg-green-500 dark:bg-green-500";
    case 5:
      return "bg-green-700 dark:bg-green-800";
    default:
      return "bg-zinc-200 dark:bg-zinc-700/50";
  }
}

export function getWeeksAndDays(): { date: Date; row: number; col: number }[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const start = new Date(today);
  start.setDate(start.getDate() - 364);
  const startDay = start.getDay();
  const weekStart = new Date(start);
  weekStart.setDate(start.getDate() - startDay);
  const result: { date: Date; row: number; col: number }[] = [];
  for (let col = 0; col < 52; col++) {
    for (let row = 0; row < 7; row++) {
      const d = new Date(weekStart);
      d.setDate(weekStart.getDate() + col * 7 + row);
      if (d > today) continue;
      const diff = Math.floor((today.getTime() - d.getTime()) / (24 * 60 * 60 * 1000));
      if (diff < 0 || diff > 364) continue;
      result.push({ date: d, row, col });
    }
  }
  return result;
}

/** Build a map from YYYY-MM-DD to { row, col } for the last 365 days */
export function getDateToGrid(): Map<string, { row: number; col: number }> {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const key = (d: Date) => d.toISOString().slice(0, 10);
  const map = new Map<string, { row: number; col: number }>();
  const start = new Date(today);
  start.setDate(start.getDate() - 364);
  const startDay = start.getDay();
  const weekStart = new Date(start);
  weekStart.setDate(start.getDate() - startDay);
  for (let col = 0; col < 52; col++) {
    for (let row = 0; row < 7; row++) {
      const d = new Date(weekStart);
      d.setDate(weekStart.getDate() + col * 7 + row);
      if (d > today) continue;
      const diff = Math.floor((today.getTime() - d.getTime()) / (24 * 60 * 60 * 1000));
      if (diff < 0 || diff > 364) continue;
      map.set(key(d), { row, col });
    }
  }
  return map;
}

/** Build grid cells: 7 rows x 52 cols, each cell has dateStr | null (last 52 weeks from today) */
export function buildGridCells(): (string | null)[][] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const key = (d: Date) => d.toISOString().slice(0, 10);
  const rows = 7;
  const cols = 52;
  const grid: (string | null)[][] = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => null)
  );
  const start = new Date(today);
  start.setDate(start.getDate() - 364);
  const startDay = start.getDay();
  const weekStart = new Date(start);
  weekStart.setDate(start.getDate() - startDay);
  for (let col = 0; col < cols; col++) {
    for (let row = 0; row < rows; row++) {
      const d = new Date(weekStart);
      d.setDate(weekStart.getDate() + col * 7 + row);
      if (d > today) continue;
      const diff = Math.floor((today.getTime() - d.getTime()) / (24 * 60 * 60 * 1000));
      if (diff >= 0 && diff <= 364) {
        grid[row][col] = key(d);
      }
    }
  }
  return grid;
}

export const WEEKS_IN_YEAR = 53;

/** Build grid cells for a full calendar year: 7 rows x 53 cols. Only cells within Jan 1–Dec 31 get a dateStr; others are null (overflow from adjacent years). */
export function buildGridCellsForYear(year: number): (string | null)[][] {
  const key = (d: Date) => d.toISOString().slice(0, 10);
  const rows = 7;
  const cols = WEEKS_IN_YEAR;
  const grid: (string | null)[][] = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => null)
  );
  const jan1 = new Date(year, 0, 1);
  const dec31 = new Date(year, 11, 31);
  const weekStart = new Date(jan1);
  weekStart.setDate(jan1.getDate() - jan1.getDay());
  for (let col = 0; col < cols; col++) {
    for (let row = 0; row < rows; row++) {
      const d = new Date(weekStart);
      d.setDate(weekStart.getDate() + col * 7 + row);
      if (d >= jan1 && d <= dec31) {
        grid[row][col] = key(d);
      }
    }
  }
  return grid;
}

/** For the year grid, get column index of the first column for each month (0–11) of the selected year only. */
export function getMonthColumnStarts(year: number): number[] {
  const jan1 = new Date(year, 0, 1);
  const dec31 = new Date(year, 11, 31);
  const weekStart = new Date(jan1);
  weekStart.setDate(jan1.getDate() - jan1.getDay());
  const starts: number[] = new Array(12);
  for (let col = 0; col < WEEKS_IN_YEAR; col++) {
    const d = new Date(weekStart);
    d.setDate(weekStart.getDate() + col * 7);
    if (d >= jan1 && d <= dec31) {
      const month = d.getMonth();
      if (starts[month] === undefined) starts[month] = col;
    }
  }
  return starts;
}

export const MONTH_NAMES = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

/**
 * Build grid cells for a single month: 7 rows (Sun–Sat) × N weeks.
 * Each cell is dateStr (YYYY-MM-DD) or null.
 */
export function buildGridCellsForMonth(
  year: number,
  month: number
): (string | null)[][] {
  const key = (d: Date) => d.toISOString().slice(0, 10);
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const firstWeekday = firstDay.getDay();
  const daysInMonth = lastDay.getDate();
  const cols = Math.ceil((daysInMonth + firstWeekday) / 7);
  const rows = 7;
  const grid: (string | null)[][] = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => null)
  );
  for (let col = 0; col < cols; col++) {
    for (let row = 0; row < rows; row++) {
      const dayNum = col * 7 + row - firstWeekday + 1;
      if (dayNum >= 1 && dayNum <= daysInMonth) {
        const d = new Date(year, month, dayNum);
        grid[row][col] = key(d);
      }
    }
  }
  return grid;
}
