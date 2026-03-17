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
              cursor-pointer transition-colors
              ${isSelected
                ? "font-bold text-blue-500 border-b-2 border-blue-500 dark:border-blue-400 dark:text-blue-400"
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
