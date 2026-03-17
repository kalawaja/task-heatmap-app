"use client";

import type { Day } from "../types";
import {
  getCompletionRate,
  getLevel,
  getLevelColorClass,
} from "../lib/heatmap";

type Props = {
  day: Day;
  isToday: boolean;
  onClick: () => void;
  fill?: boolean;
  /** When true, show tooltip below the square (e.g. for top row to avoid clipping) */
  tooltipBelow?: boolean;
};

export function DaySquare({ day, isToday, onClick, fill, tooltipBelow }: Props) {
  const level = getLevel(day);
  const colorClass = getLevelColorClass(level);
  const rate = getCompletionRate(day);
  const total = day.tasks.length;
  const label =
    total === 0
      ? "No tasks"
      : rate !== null
        ? `${Math.round(rate * 100)}% · ${total} task${total === 1 ? "" : "s"}`
        : `${total} task${total === 1 ? "" : "s"}`;
  const dateLabel = new Date(day.date + "T12:00:00").toLocaleDateString(
    undefined,
    { weekday: "short", month: "short", day: "numeric" }
  );

  const sizeClass = fill
    ? "w-full h-full min-w-0 min-h-0"
    : "w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5";

  return (
    <div className={`relative group ${fill ? "w-full h-full" : ""}`}>
      <button
        type="button"
        onClick={onClick}
        className={`
          cursor-pointer rounded-sm transition-all duration-150
          hover:scale-110 focus:outline-none focus:ring-2 focus:ring-zinc-400 focus:ring-offset-1
          ${sizeClass}
          ${colorClass}
          ${isToday ? "ring-2 ring-blue-500 dark:ring-blue-400 ring-offset-2 ring-offset-zinc-50 dark:ring-offset-zinc-950 shadow-[0_0_0_1px_rgba(59,130,246,0.3)] dark:shadow-[0_0_0_1px_rgba(96,165,250,0.4)]" : ""}
        `}
        aria-label={`${day.date}: ${label}`}
      />
      <div
        className={`pointer-events-none absolute left-1/2 -translate-x-1/2 z-50
          bg-gray-900 text-white text-xs px-2 py-1 rounded shadow-lg
          opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap
          ${tooltipBelow ? "top-full mt-2" : "bottom-full mb-2"}`}
        role="tooltip"
      >
        <div className="font-medium">{dateLabel}</div>
        <div className="text-gray-300">{label}</div>
      </div>
    </div>
  );
}
