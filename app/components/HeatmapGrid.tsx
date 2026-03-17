"use client";

import React, { useMemo } from "react";
import type { Day } from "../types";
import {
  buildGridCellsForYear,
  getMonthColumnStarts,
  MONTH_NAMES,
  WEEKS_IN_YEAR,
} from "../lib/heatmap";
import { dateKey } from "../lib/storage";
import { DaySquare } from "./DaySquare";

type Props = {
  year: number;
  getDay: (dateStr: string) => Day;
  onDayClick: (dateStr: string) => void;
};

const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function HeatmapGrid({ year, getDay, onDayClick }: Props) {
  const grid = useMemo(() => buildGridCellsForYear(year), [year]);
  const monthStarts = useMemo(() => getMonthColumnStarts(year), [year]);
  const todayStr = useMemo(() => dateKey(new Date()), []);
  const now = new Date();
  const currentYear = now.getFullYear();
  const isCurrentYear = year === currentYear;

  const cols = grid[0]?.length ?? WEEKS_IN_YEAR;

  return (
    <div
      id="grid-container"
      className="max-w-full mx-auto px-2 md:px-4 overflow-x-auto"
    >
      <div className="flex justify-center py-4">
        <div
          className="inline-block min-w-0"
          style={{
            display: "grid",
            gridTemplateColumns: `auto repeat(${cols}, minmax(10px, 1fr))`,
            gridTemplateRows: "auto repeat(7, auto)",
            gap: "2px 2px",
          }}
        >
          {/* Month labels row */}
          <div className="row-start-1 col-start-1" />
          {MONTH_NAMES.map((name, m) => {
            const start = monthStarts[m] ?? 0;
            const span =
              m < 11 ? (monthStarts[m + 1] ?? 53) - start : cols - start;
            return (
              <div
                key={name}
                className="row-start-1 text-[10px] font-medium text-zinc-500 dark:text-zinc-400 flex items-end pb-0.5"
                style={{
                  gridColumnStart: start + 2,
                  gridColumnEnd: `span ${span}`,
                }}
              >
                {name}
              </div>
            );
          })}

          {/* Day rows: label + squares */}
          {grid.map((row, rowIndex) => (
            <React.Fragment key={rowIndex}>
              <span
                className="flex items-center pr-1.5 text-[10px] text-zinc-500 dark:text-zinc-400 font-medium"
                style={{ gridRow: rowIndex + 2, gridColumn: 1 }}
              >
                {DAY_LABELS[rowIndex]}
              </span>
              {row.map((dateStr, colIndex) => (
                <div
                  key={dateStr ?? `e-${rowIndex}-${colIndex}`}
                  className="w-full relative min-w-0"
                  style={{
                    paddingBottom: "100%",
                    gridRow: rowIndex + 2,
                    gridColumn: colIndex + 2,
                  }}
                >
                  <div className="absolute inset-0 flex items-center justify-center p-px">
                    {dateStr ? (
                      <DaySquare
                        day={getDay(dateStr)}
                        isToday={isCurrentYear && dateStr === todayStr}
                        onClick={() => onDayClick(dateStr)}
                        fill
                        tooltipBelow={rowIndex === 0}
                      />
                    ) : (
                      <div
                        className="w-full h-full rounded-[2px] bg-transparent"
                        aria-hidden
                      />
                    )}
                  </div>
                </div>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
