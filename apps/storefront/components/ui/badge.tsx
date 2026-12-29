"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "success" | "warning" | "danger";
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const variants = {
    default:
      "border border-zinc-200 text-zinc-600 bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:bg-zinc-900",
    success:
      "border-green-200 text-green-700 bg-green-50 dark:border-green-900/30 dark:text-green-400 dark:bg-green-900/20",
    warning:
      "border-amber-200 text-amber-700 bg-amber-50 dark:border-amber-900/30 dark:text-amber-400 dark:bg-amber-900/20",
    danger:
      "border-red-200 text-red-700 bg-red-50 dark:border-red-900/30 dark:text-red-400 dark:bg-red-900/20",
  };

  return (
    <span
      {...props}
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold",
        variants[variant],
        className,
      )}
    />
  );
}

export { Badge };
