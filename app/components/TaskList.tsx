"use client";

import type { Task } from "../types";

type Props = {
  tasks: Task[];
  onToggle: (taskId: string) => void;
  onDelete: (taskId: string) => void;
};

export function TaskList({ tasks, onToggle, onDelete }: Props) {
  if (tasks.length === 0) {
    return (
      <p className="text-sm text-zinc-500 dark:text-zinc-400 py-2">
        No tasks yet. Add one below.
      </p>
    );
  }

  return (
    <ul className="space-y-1">
      {tasks.map((task) => (
        <li
          key={task.id}
          className="flex items-center gap-2 group"
        >
          <input
            type="checkbox"
            id={task.id}
            checked={task.completed}
            onChange={() => onToggle(task.id)}
            className="rounded border-zinc-300 dark:border-zinc-600 text-green-600 focus:ring-zinc-400"
          />
          <label
            htmlFor={task.id}
            className={`flex-1 text-sm cursor-pointer select-none ${
              task.completed
                ? "text-zinc-500 dark:text-zinc-400 line-through"
                : "text-zinc-900 dark:text-zinc-100"
            }`}
          >
            {task.title}
          </label>
          <button
            type="button"
            onClick={() => onDelete(task.id)}
            className="opacity-0 group-hover:opacity-100 text-zinc-400 hover:text-red-500 text-sm p-1 rounded transition-opacity"
            aria-label={`Delete ${task.title}`}
          >
            ×
          </button>
        </li>
      ))}
    </ul>
  );
}
