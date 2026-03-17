"use client";

type Props = {
  streak: number;
};

export function StreakCounter({ streak }: Props) {
  return (
    <div className="text-sm text-zinc-600 dark:text-zinc-400">
      <span className="font-medium text-zinc-900 dark:text-zinc-100">{streak}</span>
      {" "}
      day{streak === 1 ? "" : "s"} streak
    </div>
  );
}
