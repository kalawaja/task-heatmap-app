"use client";

type Props = {
  years: number[];
  selectedYear: number;
  onSelectYear: (year: number) => void;
};

export function YearSwitcher({ years, selectedYear, onSelectYear }: Props) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4 mb-4">
      {years.map((y) => {
        const isSelected = y === selectedYear;
        return (
          <button
            key={y}
            type="button"
            onClick={() => onSelectYear(y)}
            className={`
              cursor-pointer transition-all duration-200
              ${isSelected
                ? "font-semibold text-zinc-900 dark:text-white border-b-2 border-zinc-300 dark:border-white pb-0.5 shadow-[0_1px_0_0_rgba(255,255,255,0.5)] dark:shadow-[0_1px_0_0_rgba(255,255,255,0.6)]"
                : "text-gray-400 hover:text-zinc-900 dark:hover:text-zinc-100"
              }
            `}
            aria-label={isSelected ? `Year ${y} selected` : `View year ${y}`}
            aria-current={isSelected ? "true" : undefined}
          >
            {y}
          </button>
        );
      })}
    </div>
  );
}
