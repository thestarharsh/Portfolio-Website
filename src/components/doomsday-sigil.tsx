"use client";

import { AvengersEmblem } from "@/components/avengers-emblem";

export function DoomsdaySigil() {
  return (
    <div className="group relative mx-auto flex size-60 items-center justify-center sm:size-72">
      {/* Subtle emerald atmospheric backlight behind the official Doomsday A */}
      <div
        className="pointer-events-none absolute inset-6 rounded-full opacity-40 blur-[56px] transition-opacity duration-500 group-hover:opacity-60"
        style={{
          background:
            "radial-gradient(circle, rgba(65, 213, 75, 0.5) 0%, rgba(21, 150, 59, 0.18) 55%, transparent 75%)",
        }}
      />

      <AvengersEmblem
        detailed
        className="relative size-60 transition-transform duration-300 group-hover:scale-[1.02] sm:size-72"
      />
    </div>
  );
}
