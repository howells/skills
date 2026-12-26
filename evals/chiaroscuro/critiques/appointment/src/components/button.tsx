import { clsx } from "clsx";
import type { ComponentProps } from "react";

type ButtonProps = ComponentProps<"button"> & { variant?: "primary" | "secondary" };

export function Button({ variant = "primary", className, ...props }: ButtonProps) {
  return (
    <button
      className={clsx(
        "relative inline-flex h-10 items-center justify-center rounded-lg px-4 text-sm font-medium after:absolute after:inset-x-0 after:-inset-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-50",
        variant === "primary" && "bg-brand text-white",
        variant === "secondary" && "bg-surface text-ink ring-1 ring-line",
        className,
      )}
      {...props}
    />
  );
}
