import { clsx } from "clsx";

interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  sublabel?: string;
  className?: string;
}

export function ProgressBar({
  value,
  max = 100,
  label,
  sublabel,
  className,
}: ProgressBarProps) {
  const percent = Math.round((value / max) * 100);

  return (
    <div className={clsx("w-full", className)}>
      {(label || sublabel) && (
        <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1.5">
          {label && <span>{label}</span>}
          {sublabel && <span>{sublabel}</span>}
        </div>
      )}
      <div className="bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
        <div
          className="bg-purple-600 h-full rounded-full transition-[width] duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
