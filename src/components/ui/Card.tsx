import type { HTMLAttributes } from "react";
import { clsx } from "clsx";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padding?: "sm" | "md" | "lg";
}

export function Card({
  padding = "md",
  className,
  children,
  ...props
}: CardProps) {
  const padStyles = {
    sm: "p-3",
    md: "p-4",
    lg: "p-6",
  };

  return (
    <div
      className={clsx(
        "bg-white border border-gray-200 rounded-xl dark:bg-gray-900 dark:border-gray-800",
        padStyles[padding],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
