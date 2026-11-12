"use client";

import React, { useRef } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  glow?: "violet" | "cyan" | "pink" | "none";
  interactive?: boolean;
}

const glowClasses = {
  violet: "hover:shadow-glow hover:border-accent-violet/40",
  cyan: "hover:shadow-glow-cyan hover:border-accent-cyan/40",
  pink: "hover:shadow-glow-pink hover:border-accent-pink/40",
  none: "hover:border-white/20",
};

const spotColor = {
  violet: "bg-accent-violet/25",
  cyan: "bg-accent-cyan/20",
  pink: "bg-accent-pink/20",
  none: "bg-white/10",
};

export function GlassCard({
  children,
  className,
  glow = "none",
  interactive = true,
  onPointerMove,
  ...props
}: GlassCardProps) {
  const spotRef = useRef<HTMLDivElement>(null);

  // Cursor-following spotlight: a solid blurred orb moved via transform (no re-render).
  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e);
    const spot = spotRef.current;
    if (!spot || e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    spot.style.transform = `translate(${e.clientX - r.left - 100}px, ${e.clientY - r.top - 100}px)`;
  };

  return (
    <div
      onPointerMove={handleMove}
      className={cn(
        "group/card rounded-2xl glass-panel p-6 border border-white/10 transition-all duration-500 ease-out relative overflow-hidden",
        interactive && "hover:-translate-y-2 hover:scale-[1.015]",
        glowClasses[glow],
        className
      )}
      {...props}
    >
      {interactive && (
        <div
          ref={spotRef}
          aria-hidden
          className={cn(
            "absolute top-0 left-0 w-[200px] h-[200px] rounded-full blur-3xl pointer-events-none opacity-0 group-hover/card:opacity-100 transition-opacity duration-500",
            spotColor[glow]
          )}
        />
      )}
      {/* Subtle top edge specular highlight — solid 1px neon line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-accent-cyan/20 pointer-events-none" />
      <div className="relative">{children}</div>
    </div>
  );
}
