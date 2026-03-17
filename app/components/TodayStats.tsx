"use client";

import type { Day } from "../types";

type Props = {
  day: Day;
};

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M3 8l3 3 7-7" />
    </svg>
  );
}

function CircleIcon({ className, filled }: { className?: string; filled?: boolean }) {
  return filled ? (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden
    >
      <circle cx="8" cy="8" r="5" />
    </svg>
  ) : (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden
    >
      <circle cx="8" cy="8" r="5" />
    </svg>
  );
}

export function TodayStats({ day }: Props) {
  const totalTasks = day.tasks.length;
  const completedTasks = day.tasks.filter((t) => t.completed).length;
  const remainingTasks = totalTasks - completedTasks;
  const completionRate =
    totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;
  const roundedRate = Math.round(completionRate);

  return (
    <div className="mt-2 text-sm text-gray-500 dark:text-gray-400">
      <div className="font-medium text-gray-700 dark:text-gray-300 mb-2">
        Today
      </div>
      {totalTasks === 0 ? (
        <p className="text-gray-500 dark:text-gray-400">No tasks for today</p>
      ) : (
        <ul className="space-y-2">
          <li className="flex items-center gap-2" title="Completed tasks">
            <span
              className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
              aria-hidden
            >
              <CheckIcon className="h-3 w-3" />
            </span>
            <span>
              <span className="font-medium text-zinc-800 dark:text-zinc-200">
                {completedTasks}
              </span>{" "}
              completed
            </span>
          </li>
          <li className="flex items-center gap-2" title="Remaining tasks">
            <span
              className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400"
              aria-hidden
            >
              <CircleIcon className="h-3 w-3" filled={false} />
            </span>
            <span>
              <span className="font-medium text-zinc-800 dark:text-zinc-200">
                {remainingTasks}
              </span>{" "}
              remaining
            </span>
          </li>
          <li className="flex flex-col gap-1.5" title="Completion progress">
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2">
                <span
                  className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-emerald-500/10"
                  aria-hidden
                >
                  <span
                    className="h-2 w-2 rounded-full bg-emerald-500"
                    style={{ opacity: 0.8 }}
                  />
                </span>
                <span>
                  <span className="font-medium text-zinc-800 dark:text-zinc-200">
                    {roundedRate}%
                  </span>{" "}
                  done
                </span>
              </span>
            </div>
            <div
              className="h-1.5 w-full max-w-[120px] overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-700"
              role="progressbar"
              aria-valuenow={roundedRate}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Completion progress"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-600 dark:from-emerald-500 dark:to-emerald-700 transition-[width] duration-300 ease-out"
                style={{ width: `${roundedRate}%` }}
              />
            </div>
          </li>
        </ul>
      )}
    </div>
  );
}
