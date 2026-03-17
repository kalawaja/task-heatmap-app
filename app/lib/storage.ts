import type { Day } from "../types";

const STORAGE_KEY = "task-heatmap-days";

export function loadDays(): Record<string, Day> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, Day>;
    return typeof parsed === "object" && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

export function saveDays(days: Record<string, Day>): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(days));
  } catch {
    // ignore
  }
}

export function dateKey(d: Date): string {
  return d.toISOString().slice(0, 10);
}
