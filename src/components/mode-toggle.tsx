"use client";

import { THEME_PRESETS, useStudio } from "@/components/studio-provider";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Palette } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function ModeToggle() {
  const { preset, setPreset, playTick } = useStudio();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("mousedown", onPointerDown);
    return () => window.removeEventListener("mousedown", onPointerDown);
  }, []);

  const current = THEME_PRESETS.find((p) => p.id === preset) ?? THEME_PRESETS[0];

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => {
          playTick("click");
          setOpen((prev) => !prev);
        }}
        aria-label="Switch studio theme preset"
        className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border/70 bg-secondary/50 px-2.5 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-secondary"
      >
        <span
          className="size-2.5 rounded-full"
          style={{ backgroundColor: current.swatch }}
        />
        <span className="hidden md:inline">{current.label}</span>
        <Palette className="size-3.5 text-muted-foreground md:hidden" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            className="absolute right-0 top-11 z-50 w-56 rounded-2xl border border-border/80 bg-popover/95 p-1.5 shadow-2xl backdrop-blur-xl"
          >
            <div className="px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Studio Theme
            </div>
            <div className="space-y-0.5">
              {THEME_PRESETS.map((item) => {
                const active = item.id === preset;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setPreset(item.id);
                      setOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs transition-colors ${
                      active
                        ? "bg-primary/15 text-foreground"
                        : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className="size-3 rounded-full border border-white/20"
                        style={{ backgroundColor: item.swatch }}
                      />
                      <span>
                        <span className="block font-medium text-foreground">{item.label}</span>
                        <span className="block text-[10px] text-muted-foreground">
                          {item.description}
                        </span>
                      </span>
                    </span>
                    {active && <Check className="size-3.5 text-primary" />}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
