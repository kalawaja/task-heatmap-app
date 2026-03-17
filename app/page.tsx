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
          <a
            href="/learn"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-zinc-500 dark:text-zinc-400 underline hover:text-zinc-700 dark:hover:text-zinc-300 transition-colors"
          >
            Learn how we count contributions
          </a>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-zinc-500 dark:text-zinc-400">Less</span>
            <div className="flex gap-1" aria-hidden>
              <div className="w-2.5 h-2.5 rounded-[2px] bg-zinc-100 dark:bg-zinc-800/60" />
              <div className="w-2.5 h-2.5 rounded-[2px] bg-red-500 dark:bg-red-600" />
              <div className="w-2.5 h-2.5 rounded-[2px] bg-orange-500 dark:bg-orange-500" />
              <div className="w-2.5 h-2.5 rounded-[2px] bg-yellow-500 dark:bg-yellow-500" />
              <div className="w-2.5 h-2.5 rounded-[2px] bg-emerald-400 dark:bg-emerald-600" />
              <div className="w-2.5 h-2.5 rounded-[2px] bg-emerald-700 dark:bg-emerald-500" />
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
