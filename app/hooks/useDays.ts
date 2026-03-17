"use client";

import { useCallback, useEffect, useState } from "react";
import type { Day } from "../types";
import { dateKey, loadDays, saveDays } from "../lib/storage";

function generateId(): string {
  return crypto.randomUUID?.() ?? `id-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function useDays() {
  const [days, setDays] = useState<Record<string, Day>>({});

  useEffect(() => {
    setDays(loadDays());
  }, []);

  const persist = useCallback((next: Record<string, Day>) => {
    setDays(next);
    saveDays(next);
  }, []);

  const getDay = useCallback(
    (dateStr: string): Day => {
      return (
        days[dateStr] ?? {
          date: dateStr,
          tasks: [],
        }
      );
    },
    [days]
  );

  const updateDay = useCallback(
    (dateStr: string, updater: (day: Day) => Day) => {
      const current = getDay(dateStr);
      const next = { ...days, [dateStr]: updater(current) };
      persist(next);
    },
    [days, getDay, persist]
  );

  const addTask = useCallback(
    (dateStr: string, title: string) => {
      if (!title.trim()) return;
      updateDay(dateStr, (day) => ({
        ...day,
        tasks: [
          ...day.tasks,
          { id: generateId(), title: title.trim(), completed: false },
        ],
      }));
    },
    [updateDay]
  );

  const toggleTask = useCallback(
    (dateStr: string, taskId: string) => {
      updateDay(dateStr, (day) => ({
        ...day,
        tasks: day.tasks.map((t) =>
          t.id === taskId ? { ...t, completed: !t.completed } : t
        ),
      }));
    },
    [updateDay]
  );

  const deleteTask = useCallback(
    (dateStr: string, taskId: string) => {
      updateDay(dateStr, (day) => ({
        ...day,
        tasks: day.tasks.filter((t) => t.id !== taskId),
      }));
    },
    [updateDay]
  );

  return { days, getDay, addTask, toggleTask, deleteTask };
}
