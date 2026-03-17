"use client";

import { useMemo } from "react";
import type { Day } from "../types";
import { buildGridCellsForMonth, MONTH_NAMES } from "../lib/heatmap";
import { DaySquare } from "./DaySquare";

type Props = {
  year: number;
  month: number;
  getDay: (dateStr: string) => Day;
  onDayClick: (dateStr: string) => void;
  isCurrentYear: boolean;
  todayStr: string;
  isCurrentMonth: boolean;
};

const DAY_LABELS = ["S", "M", "T", "W", "T", "F", "S"];

export function MonthSection({
  year,
  month,
  getDay,
  onDayClick,
  isCurrentYear,
  todayStr,
  isCurrentMonth,
}: Props) {
  const grid = useMemo(() => buildGridCellsForMonth(year, month), [year, month]);
  const cols = grid[0]?.length ?? 0;

  return (
    <section
      className={`rounded-lg border bg-white dark:bg-zinc-900/50 p-3 sm:p-4 shadow-sm transition-all duration-200 hover:shadow-md ${
        isCurrentMonth
          ? "border-blue-400/60 dark:border-blue-500/50 ring-1 ring-blue-400/20 dark:ring-blue-500/20"
          : "border-zinc-200 dark:border-zinc-700/60"
      }`}
      aria-label={`${MONTH_NAMES[month]} ${year}`}
    >
      <h3
        className={`text-xs font-semibold mb-2 sm:mb-3 tracking-tight ${
          isCurrentMonth
            ? "text-blue-600 dark:text-blue-400"
            : "text-zinc-600 dark:text-zinc-400"
        }`}
      >
        {MONTH_NAMES[month]}
      </h3>
      <div
        className="grid gap-0.5 w-full min-w-0"
        style={{
          gridTemplateRows: "repeat(7, auto)",
          gridTemplateColumns: `auto repeat(${cols}, minmax(8px, 1fr))`,
        }}
      >
        {grid.flatMap((row, rowIndex) => [
          <span
            key={`label-${month}-${rowIndex}`}
            className="flex items-center pr-1 text-[9px] text-zinc-400 dark:text-zinc-500 font-medium"
            aria-hidden
          >
            {DAY_LABELS[rowIndex]}
          </span>,
          ...row.map((dateStr, colIndex) => (
            <div
              key={dateStr ?? `e-${month}-${rowIndex}-${colIndex}`}
              className="w-full relative min-w-0"
              style={{ paddingBottom: "100%" }}
            >
              <div className="absolute inset-0 flex items-center justify-center p-px">
                {dateStr ? (
                  <DaySquare
                    day={getDay(dateStr)}
                    isToday={isCurrentYear && dateStr === todayStr}
                    onClick={() => onDayClick(dateStr)}
                    fill
                  />
                ) : (
                  <div
                    className="w-full h-full rounded-[2px] bg-transparent"
                    aria-hidden
                  />
                )}
              </div>
            </div>
          )),
        ])}
      </div>
    </section>
  );
}
