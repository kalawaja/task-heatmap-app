"use client";

import type { Day } from "../types";

type Props = {
  day: Day;
};

export function TodayStats({ day }: Props) {
  const totalTasks = day.tasks.length;
  const completedTasks = day.tasks.filter((t) => t.completed).length;
  const remainingTasks = totalTasks - completedTasks;
  const completionRate =
    totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  return (
    <div className="mt-2 text-sm text-gray-400 dark:text-gray-500">
      <div className="font-medium text-gray-600 dark:text-gray-400 mb-1">
        Today:
      </div>
      {totalTasks === 0 ? (
        <p>No tasks for today</p>
      ) : (
        <ul className="space-y-0.5">
          <li>✅ {completedTasks} completed</li>
          <li>⏳ {remainingTasks} remaining</li>
          <li>📊 {Math.round(completionRate)}% done</li>
        </ul>
      )}
    </div>
  );
}
