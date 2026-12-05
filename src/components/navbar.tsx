"use client";

import { AvengersEmblem } from "@/components/avengers-emblem";
import { ModeToggle } from "@/components/mode-toggle";
import { useStudio } from "@/components/studio-provider";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Command } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navItems = [
  { href: "/#about", id: "about", label: "Overview" },
  { href: "/#opensource", id: "opensource", label: "instagrep" },
  { href: "/#experience", id: "experience", label: "Experience" },
  { href: "/#projects", id: "projects", label: "Work" },
  { href: "/blog", id: "blog", label: "Blog" },
];

const HOME_SECTION_IDS = ["about", "opensource", "experience", "projects"];

export default function Navbar() {
  const pathname = usePathname();
  const { setCommandOpen, playTick } = useStudio();
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    if (pathname.startsWith("/blog")) {
      setActiveSection("blog");
      return;
    }

    const updateActive = () => {
      const scrollMarker = window.scrollY + 180;
      let current = "about";

      for (const id of HOME_SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.offsetTop <= scrollMarker) {
          current = id;
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48) {
        current = "projects";
      }

      setActiveSection(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-4 z-50">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between gap-1.5 rounded-2xl border border-border/80 bg-card/90 px-2 py-2 shadow-lg backdrop-blur-md sm:gap-2 sm:px-2.5">
          <Link
            href="/#about"
            onClick={() => playTick("click")}
            className="flex shrink-0 items-center gap-2 rounded-xl px-1 py-1 text-sm font-semibold tracking-tight transition-colors hover:bg-muted/50 sm:px-1.5"
          >
            <span className="grid size-7 place-items-center rounded-lg border border-primary/35 bg-primary/10">
              <AvengersEmblem detailed={false} className="size-5" />
            </span>
            <span className="hidden tracking-tight md:inline">{DATA.name}</span>
          </Link>

          <div className="no-scrollbar flex items-center gap-0.5 overflow-x-auto rounded-xl bg-muted/40 p-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => playTick("click")}
                  className={cn(
                    "relative shrink-0 rounded-lg px-1.5 py-1.5 text-[10.5px] font-medium transition-colors sm:px-3 sm:text-xs",
                    isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-lg border border-border/80 bg-background shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                playTick("click");
                setCommandOpen(true);
              }}
              aria-label="Open command palette"
              className="hidden h-8 items-center gap-1.5 rounded-lg border border-border/70 bg-secondary/50 px-2.5 font-mono text-[11px] text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground sm:inline-flex"
            >
              <Command className="size-3.5" />
              <span>K</span>
            </button>

            <ModeToggle />
          </div>
        </nav>
      </div>
    </header>
  );
}
