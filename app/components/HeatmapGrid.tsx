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

/** GitHub-style ~10px day squares; fixed size for consistency across years */
const SQUARE_SIZE_PX = 10;
const GAP_PX = 3;

/** First and last column indices that contain at least one day in the selected year */
function getYearColumnRange(grid: (string | null)[][]): { firstCol: number; lastCol: number } {
  const cols = grid[0]?.length ?? 0;
  let firstCol = 0;
  let lastCol = cols - 1;
  for (let c = 0; c < cols; c++) {
    if (grid.some((row) => row[c] != null)) {
      firstCol = c;
      break;
    }
  }
  for (let c = cols - 1; c >= 0; c--) {
    if (grid.some((row) => row[c] != null)) {
      lastCol = c;
      break;
    }
  }
  return { firstCol, lastCol };
}

export function HeatmapGrid({ year, getDay, onDayClick }: Props) {
  const fullGrid = useMemo(() => buildGridCellsForYear(year), [year]);
  const { firstCol, lastCol } = useMemo(
    () => getYearColumnRange(fullGrid),
    [fullGrid]
  );
  const monthStarts = useMemo(() => getMonthColumnStarts(year), [year]);
  const todayStr = useMemo(() => dateKey(new Date()), []);
  const now = new Date();
  const currentYear = now.getFullYear();
  const isCurrentYear = year === currentYear;

  /** Only columns that contain days in the selected year; no leading/trailing overflow from other years */
  const grid = useMemo(
    () => fullGrid.map((row) => row.slice(firstCol, lastCol + 1)),
    [fullGrid, firstCol, lastCol]
  );
  const cols = grid[0]?.length ?? 0;

  return (
    <div
      id="grid-container"
      className="max-w-full mx-auto px-2 md:px-4 overflow-x-auto"
    >
      <div className="flex justify-center py-4">
        <div
          role="grid"
          aria-label={`Contribution heatmap for ${year}`}
          className="inline-block min-w-0"
          style={{
            display: "grid",
            gridTemplateColumns: `auto repeat(${cols}, ${SQUARE_SIZE_PX}px)`,
            gridTemplateRows: `auto repeat(7, ${SQUARE_SIZE_PX}px)`,
            gap: `${GAP_PX}px`,
          }}
        >
          {/* Month labels row: aligned to trimmed columns (only selected year) */}
          <div className="row-start-1 col-start-1" />
          {MONTH_NAMES.map((name, m) => {
            const startFull = monthStarts[m] ?? 0;
            const endFull =
              m < 11 ? (monthStarts[m + 1] ?? WEEKS_IN_YEAR) : WEEKS_IN_YEAR;
            const startTrimmed = Math.max(0, startFull - firstCol);
            const endTrimmed = Math.min(cols, endFull - firstCol);
            if (startTrimmed >= cols || endTrimmed <= 0) return null;
            const span = endTrimmed - startTrimmed;
            return (
              <div
                key={name}
                className="row-start-1 text-[10px] font-medium text-zinc-500 dark:text-zinc-400 flex items-end pb-0.5"
                style={{
                  gridColumnStart: startTrimmed + 2,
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
                  role={dateStr ? "gridcell" : undefined}
                  className={`w-full h-full relative min-w-0 min-h-0 ${dateStr ? "cursor-pointer" : ""}`}
                  style={{
                    gridRow: rowIndex + 2,
                    gridColumn: colIndex + 2,
                  }}
                  {...(dateStr
                    ? {
                        onClick: (e: React.MouseEvent) => {
                          if ((e.target as HTMLElement).closest("button")) return;
                          onDayClick(dateStr);
                        },
                      }
                    : {})}
                >
                  <div className={`absolute inset-0 flex items-center justify-center ${dateStr ? "cursor-pointer" : ""}`}>
                    {dateStr ? (
                      <DaySquare
                        day={getDay(dateStr)}
                        isToday={isCurrentYear && dateStr === todayStr}
                        onClick={() => onDayClick(dateStr)}
                        fill
                        tooltipBelow={rowIndex === 0}
                        tooltipId={`heatmap-tip-${year}-${rowIndex}-${colIndex}`}
                        labelId={`heatmap-date-${year}-${rowIndex}-${colIndex}`}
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
