"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

export interface EmptyStateProps {
  title: string;
  description?: string;
  action?: { label: string; href: string };
  className?: string;
}

export function EmptyState({
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div className={cn("mt-12 text-center", className)}>
      <p className="text-zinc-500 dark:text-zinc-400">{title}</p>
      {description && (
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
          {description}
        </p>
      )}
      {action && (
        <Link
          href={action.href}
          className="mt-6 inline-block rounded-full bg-primary px-6 py-2 text-sm font-medium text-primary-inverse hover:bg-primary-hover dark:bg-primary dark:text-primary-inverse dark:hover:bg-primary-hover"
        >
          {action.label}
        </Link>
      )}
    </div>
  );
}
