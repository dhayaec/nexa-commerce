"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "secondary" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "md", ...props }, ref) => {
    const variants = {
      default:
        "bg-primary text-primary-inverse hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-primary dark:bg-primary dark:text-primary-inverse dark:hover:bg-primary-hover",
      secondary:
        "bg-white text-foreground border border-border hover:bg-secondary dark:bg-zinc-900 dark:text-white dark:border-zinc-800 dark:hover:bg-zinc-800",
      danger:
        "bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-950/40 dark:text-red-400 dark:hover:bg-red-900/30",
      ghost:
        "bg-transparent text-muted hover:bg-secondary dark:text-zinc-400 dark:hover:bg-zinc-800",
    };

    const sizes = {
      sm: "px-3 py-1.5 text-sm",
      md: "px-4 py-2 text-sm font-medium",
      lg: "px-6 py-3 text-base font-medium",
    };

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none disabled:opacity-50 disabled:pointer-events-none",
          variants[variant],
          sizes[size],
          className,
        )}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button };
