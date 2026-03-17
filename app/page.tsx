"use client";

import { useState, useMemo, useEffect } from "react";
import { HeatmapGrid } from "./components/HeatmapGrid";
import { DayModal } from "./components/DayModal";
import { StreakCounter } from "./components/StreakCounter";
import { TodayStats } from "./components/TodayStats";
import { YearSwitcher } from "./components/YearSwitcher";
import { useDays } from "./hooks/useDays";
import { dateKey } from "./lib/storage";
import { getCurrentStreak } from "./lib/streak";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const currentYear = new Date().getFullYear();
  const [year, setYear] = useState(currentYear);
  const years = [currentYear - 3, currentYear - 2, currentYear - 1, currentYear];
  const { getDay, addTask, toggleTask, deleteTask } = useDays();
  const [modalDate, setModalDate] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const streak = useMemo(() => getCurrentStreak(getDay), [getDay]);
  const todayStr = mounted ? dateKey(new Date()) : "";
  const todayDay = getDay(todayStr);

  const selectedDay = modalDate ? getDay(modalDate) : null;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
      <main className="max-w-6xl mx-auto px-4 py-8 sm:px-6">
        <header className="mb-8">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            Task Heatmap
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Track daily tasks. Complete all tasks for a day to build your streak.
          </p>
          <div className="mt-4">
            <StreakCounter streak={streak} />
            <TodayStats day={todayDay} />
          </div>
        </header>

        <section className="mb-6">
          <h2 className="sr-only">Contribution heatmap</h2>
          {mounted ? (
            <>
              <YearSwitcher
                years={years}
                selectedYear={year}
                onSelectYear={setYear}
              />
              <HeatmapGrid
                year={year}
                getDay={getDay}
                onDayClick={setModalDate}
              />
            </>
          ) : (
            <div className="h-[180px] animate-pulse rounded-lg bg-zinc-200 dark:bg-zinc-800" aria-hidden />
          )}
        </section>

        <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Learn how we count contributions
          </p>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-zinc-500 dark:text-zinc-400">Less</span>
            <div className="flex gap-1" aria-hidden>
              <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-sm bg-zinc-200 dark:bg-zinc-700/50" />
              <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-sm bg-red-500 dark:bg-red-600" />
              <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-sm bg-orange-500 dark:bg-orange-500" />
              <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-sm bg-yellow-500 dark:bg-yellow-500" />
              <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-sm bg-green-500 dark:bg-green-500" />
              <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-sm bg-green-700 dark:bg-green-800" />
            </div>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">More</span>
          </div>
        </div>
      </main>

      {selectedDay && (
        <DayModal
          day={selectedDay}
          onClose={() => setModalDate(null)}
          onAddTask={(title) => addTask(modalDate!, title)}
          onToggleTask={(id) => toggleTask(modalDate!, id)}
          onDeleteTask={(id) => deleteTask(modalDate!, id)}
        />
      )}
    </div>
  );
}
