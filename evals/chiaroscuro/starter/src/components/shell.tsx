import { clsx } from "clsx";
import type { ReactNode } from "react";

type ShellProps = { product: string; nav: string[]; current: string; children: ReactNode };

export function Shell({ product, nav, current, children }: ShellProps) {
  return (
    <div className="min-h-dvh">
      <header className="flex h-14 items-center gap-6 border-b border-line bg-surface px-4 sm:px-6">
        <a href="/" className="flex h-11 min-w-11 items-center font-semibold">{product}</a>
        <nav className="flex min-w-0 gap-1 overflow-x-auto">
          {nav.map((item) => (
            <a
              key={item}
              href={`/${item.toLowerCase()}`}
              aria-current={item === current ? "page" : undefined}
              className={clsx(
                "flex h-11 min-w-11 items-center justify-center px-2 text-sm",
                item === current ? "text-ink" : "text-muted",
              )}
            >
              {item}
            </a>
          ))}
        </nav>
      </header>
      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">{children}</main>
    </div>
  );
}
