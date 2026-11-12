import React from "react";

/** Infinite horizontal ticker. Pauses on hover; static under reduced motion. */
export function Marquee({ items }: { items: string[] }) {
  const row = (
    <ul className="flex shrink-0 items-center gap-10 pr-10 animate-marquee group-hover:[animation-play-state:paused]">
      {items.map((t) => (
        <li
          key={t}
          className="flex items-center gap-10 whitespace-nowrap font-mono text-xs uppercase tracking-[0.25em] text-[var(--muted)]"
        >
          <span>{t}</span>
          <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan/60" />
        </li>
      ))}
    </ul>
  );
  return (
    <div
      className="group flex overflow-hidden py-5 border-y border-[var(--border)] bg-[var(--glass-fill)]"
      aria-label="Technologies used"
    >
      {row}
      <div aria-hidden className="flex">
        {row}
      </div>
    </div>
  );
}
