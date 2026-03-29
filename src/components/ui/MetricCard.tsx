interface MetricCardProps {
  label: string;
  value: string | number;
  className?: string;
}

export function MetricCard({ label, value, className }: MetricCardProps) {
  return (
    <div
      className={`bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4 ${className ?? ""}`}
    >
      <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
      <p className="text-2xl font-medium text-gray-900 dark:text-gray-100 mt-1">
        {value}
      </p>
    </div>
  );
}
