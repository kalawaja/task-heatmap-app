"use client";

import { useEffect } from "react";
import type { Day } from "../types";
import { AddTaskInput } from "./AddTaskInput";
import { TaskList } from "./TaskList";

type Props = {
  day: Day;
  onClose: () => void;
  onAddTask: (title: string) => void;
  onToggleTask: (taskId: string) => void;
  onDeleteTask: (taskId: string) => void;
};

export function DayModal({
  day,
  onClose,
  onAddTask,
  onToggleTask,
  onDeleteTask,
}: Props) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  const dateLabel = new Date(day.date + "T12:00:00").toLocaleDateString(
    undefined,
    { weekday: "long", month: "long", day: "numeric", year: "numeric" }
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="day-modal-title"
    >
      <div
        className="bg-white dark:bg-zinc-900 rounded-xl shadow-xl max-w-md w-full max-h-[85vh] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b border-zinc-200 dark:border-zinc-700">
          <h2 id="day-modal-title" className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            {dateLabel}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-700 dark:hover:text-zinc-300 transition-colors"
            aria-label="Close"
          >
            ×
          </button>
        </div>
        <div className="p-4 overflow-y-auto flex-1">
          <TaskList
            tasks={day.tasks}
            onToggle={onToggleTask}
            onDelete={onDeleteTask}
          />
          <div className="mt-4 pt-4 border-t border-zinc-200 dark:border-zinc-700">
            <AddTaskInput onAdd={onAddTask} />
          </div>
        </div>
      </div>
    </div>
  );
}
