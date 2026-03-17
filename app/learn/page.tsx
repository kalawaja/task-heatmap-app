import Link from "next/link";

export const metadata = {
  title: "How we count contributions",
  description: "How task completion is counted for the heatmap and streaks",
};

export default function LearnPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
      <main className="max-w-2xl mx-auto px-4 py-12 sm:px-6">
        <Link
          href="/"
          className="inline-block text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 mb-8 transition-colors"
        >
          ← Back to Task Heatmap
        </Link>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
          How we count contributions
        </h1>
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
          This page explains how task completion is used in the heatmap and
          streaks.
        </p>

        <section className="mt-8 space-y-6">
          <div>
            <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100">
              Completion rate per day
            </h2>
            <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
              For each day, we count how many tasks you have and how many are
              completed. The <strong>completion rate</strong> is:
            </p>
            <p className="mt-2 text-sm font-mono bg-zinc-100 dark:bg-zinc-800 rounded px-3 py-2 text-zinc-700 dark:text-zinc-300">
              completion rate = completed tasks ÷ total tasks
            </p>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
              If a day has no tasks, it is treated as empty (light square). If
              there are tasks, the rate is a number between 0% and 100%.
            </p>
          </div>

          <div>
            <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100">
              Heatmap colors
            </h2>
            <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
              Each day square is colored by completion:
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-xs text-zinc-500 dark:text-zinc-400">Less</span>
              <div className="flex gap-1" aria-hidden>
                <div className="w-2.5 h-2.5 rounded-[2px] bg-zinc-100 dark:bg-zinc-800/60" title="No tasks" />
                <div className="w-2.5 h-2.5 rounded-[2px] bg-red-500 dark:bg-red-600" title="0% completed" />
                <div className="w-2.5 h-2.5 rounded-[2px] bg-orange-500 dark:bg-orange-500" title="1–49%" />
                <div className="w-2.5 h-2.5 rounded-[2px] bg-yellow-500 dark:bg-yellow-500" title="50%" />
                <div className="w-2.5 h-2.5 rounded-[2px] bg-emerald-400 dark:bg-emerald-600" title="51–99%" />
                <div className="w-2.5 h-2.5 rounded-[2px] bg-emerald-700 dark:bg-emerald-500" title="100%" />
              </div>
              <span className="text-xs text-zinc-500 dark:text-zinc-400">More</span>
            </div>
            <ul className="mt-3 text-sm text-zinc-600 dark:text-zinc-300 space-y-1.5 list-none">
              <li className="flex items-center gap-2">
                <span className="shrink-0 w-2.5 h-2.5 rounded-[2px] bg-zinc-100 dark:bg-zinc-800/60" aria-hidden />
                <span>No tasks</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="shrink-0 w-2.5 h-2.5 rounded-[2px] bg-red-500 dark:bg-red-600" aria-hidden />
                <span>0% completed</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="shrink-0 w-2.5 h-2.5 rounded-[2px] bg-orange-500 dark:bg-orange-500" aria-hidden />
                <span>1–49% completed</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="shrink-0 w-2.5 h-2.5 rounded-[2px] bg-yellow-500 dark:bg-yellow-500" aria-hidden />
                <span>50% completed</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="shrink-0 w-2.5 h-2.5 rounded-[2px] bg-emerald-400 dark:bg-emerald-600" aria-hidden />
                <span>51–99% completed</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="shrink-0 w-2.5 h-2.5 rounded-[2px] bg-emerald-700 dark:bg-emerald-500" aria-hidden />
                <span>100% completed</span>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-base font-medium text-zinc-900 dark:text-zinc-100">
              Streaks
            </h2>
            <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
              Your <strong>streak</strong> is the number of consecutive days
              (counting backwards from today) where you had at least one task
              and completed <strong>100%</strong> of them. If today has no
              tasks or is not fully complete, the streak is 0. Completing all
              tasks today adds one more day to your streak.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
