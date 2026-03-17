"use client";

import type { Day } from "../types";
import {
  getCompletionRate,
  getContributionLevel,
  getContributionColorClass,
} from "../lib/heatmap";

type Props = {
  day: Day;
  isToday: boolean;
  onClick: () => void;
  fill?: boolean;
  /** When true, show tooltip below the square (e.g. for top row to avoid clipping) */
  tooltipBelow?: boolean;
  /** Id for the tooltip (for aria-describedby) */
  tooltipId?: string;
  /** Id for the date label (for aria-labelledby) */
  labelId?: string;
};

export function DaySquare({
  day,
  isToday,
  onClick,
  fill,
  tooltipBelow,
  tooltipId,
  labelId,
}: Props) {
  const level = getContributionLevel(day);
  const colorClass = getContributionColorClass(level);
  const rate = getCompletionRate(day);
  const total = day.tasks.length;
  const contributionText =
    total === 0
      ? "No contributions"
      : rate !== null
        ? `${Math.round(rate * 100)}% complete · ${total} task${total === 1 ? "" : "s"}`
        : `${total} task${total === 1 ? "" : "s"}`;
  const dateLabel = new Date(day.date + "T12:00:00").toLocaleDateString(
    undefined,
    { weekday: "short", month: "short", day: "numeric" }
  );

  const sizeClass = fill
    ? "absolute inset-0 w-full h-full min-w-0 min-h-0"
    : "w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5";

  return (
    <div className={`relative group cursor-pointer ${fill ? "w-full h-full min-h-0" : ""}`}>
      <button
        type="button"
        onClick={onClick}
        data-level={level}
        className={`
          cursor-pointer rounded-[2px] transition-all duration-150
          hover:scale-110 focus:outline-none focus:ring-2 focus:ring-zinc-400 focus:ring-offset-1
          ${sizeClass}
          ${colorClass}
          ${isToday ? "ring-2 ring-white ring-offset-2 ring-offset-zinc-300 dark:ring-offset-zinc-800 shadow-[0_0_0_1px_rgba(255,255,255,0.5)] dark:shadow-[0_0_0_2px_rgba(255,255,255,0.6)]" : ""}
        `}
        aria-label={`${dateLabel}: ${contributionText}`}
        aria-labelledby={labelId}
        aria-describedby={tooltipId}
      />
      <div
        id={tooltipId}
        className={`pointer-events-none absolute left-1/2 -translate-x-1/2 z-50
          bg-gray-900 text-white text-xs px-2 py-1 rounded shadow-lg
          opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap
          ${tooltipBelow ? "top-full mt-2" : "bottom-full mb-2"}`}
        role="tooltip"
      >
        <div id={labelId} className="font-medium">
          {dateLabel}
        </div>
        <div className="text-gray-300">{contributionText}</div>
      </div>
    </div>
  );
}
