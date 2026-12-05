"use client";

import { useStudio } from "@/components/studio-provider";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DATA } from "@/data/resume";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Briefcase, CheckCircle2, GraduationCap } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const ROLE_HIGHLIGHTS: Record<number, { bullets: string[]; tags: string[] }> = {
  0: {
    bullets: [
      "Ex Founding Engineer at OsmosX — built end-to-end retailer onboarding journeys for marketplace campaigns and reporting.",
      "Engineered Campaign Review workflows spanning Display, In-Store, and Offsite Ads.",
      "Built the Content Cop AI Agent frontend surfacing automated policy & creative findings on generated ads.",
      "Led PLG campaign flow improvements, Next.js microsites for Ashok Leyland dealers, and legacy module migrations.",
    ],
    tags: [
      "Ex Founding Eng · OsmosX",
      "Micro-Frontends",
      "Content Cop AI Agent",
      "Campaign Review (Display · In-Store · Offsite)",
      "Next.js Microsites",
    ],
  },
  1: {
    bullets: [
      "Optimized custom audience targeting algorithms and creative workflows across Meta and Google campaign pipelines.",
      "Built dynamic forms and tables for used-car inventory workflows.",
      "Supported ad creative configuration flows across iOS and Android channels.",
    ],
    tags: ["Meta & Google Pipelines", "Audience Targeting", "Dynamic Forms", "Ad Creatives"],
  },
  2: {
    bullets: [
      "Completed a full-stack Web Development fellowship building real-world React & Node.js applications.",
      "Delivered responsive interfaces in collaborative engineering sprints.",
    ],
    tags: ["Full-Stack Fellowship", "React", "Node.js", "Collaborative Sprints"],
  },
};

export function ExperienceTimeline() {
  const { playTick } = useStudio();
  const [selectedIdx, setSelectedIdx] = useState(0);

  const selected = DATA.work[selectedIdx] ?? DATA.work[0];
  const highlight = ROLE_HIGHLIGHTS[selectedIdx] ?? ROLE_HIGHLIGHTS[0];

  return (
    <div className="grid gap-5 lg:grid-cols-[0.95fr_1.25fr]">
      {/* Left: Role selector rail */}
      <div className="space-y-2.5">
        {DATA.work.map((role, idx) => {
          const active = idx === selectedIdx;
          return (
            <button
              key={`${role.company}-${role.title}`}
              type="button"
              onClick={() => {
                playTick("switch");
                setSelectedIdx(idx);
              }}
              className={`relative flex w-full items-center gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                active
                  ? "border-primary/50 bg-card shadow-lg shadow-primary/15"
                  : "border-border/60 bg-card/45 hover:border-border hover:bg-card/75"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="experience-active-bar"
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className="absolute inset-y-3 left-0 w-1 rounded-r-full bg-primary shadow-[0_0_10px_#41d54b]"
                />
              )}

              <Avatar className="size-11 shrink-0 border border-border/70 bg-background">
                <AvatarImage src={role.logoUrl} alt={role.company} className="object-contain p-1" />
                <AvatarFallback>{role.company[0]}</AvatarFallback>
              </Avatar>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-sm font-semibold text-foreground">{role.company}</p>
                  <span className="shrink-0 font-mono text-[10px] text-muted-foreground">
                    {role.start} – {role.end ?? "Present"}
                  </span>
                </div>
                <p className="mt-0.5 truncate text-xs text-primary">{role.title}</p>
              </div>
            </button>
          );
        })}

        {/* Education Card */}
        {DATA.education.map((edu) => (
          <Link
            key={edu.school}
            href={edu.href}
            target="_blank"
            rel="noreferrer"
            onClick={() => playTick("click")}
            className="flex items-center gap-3.5 rounded-2xl border border-border/60 bg-card/45 p-4 transition-colors hover:border-primary/40 hover:bg-card/75"
          >
            <Avatar className="size-11 shrink-0 border border-border/70 bg-background">
              <AvatarImage src={edu.logoUrl} alt={edu.school} className="object-contain p-1" />
              <AvatarFallback>
                <GraduationCap className="size-4" />
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold text-foreground">{edu.school}</p>
                <span className="shrink-0 rounded-full border border-primary/40 bg-primary/10 px-2 py-0.5 font-mono text-[10px] text-primary">
                  CGPA {edu.cgpa}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {edu.degree} · {edu.start}–{edu.end}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {/* Right: Detailed role breakdown */}
      <div className="bento-surface flex flex-col justify-between p-6 sm:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${selected.company}-${selected.title}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="space-y-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border/60 pb-5">
              <div>
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-primary">
                  <Briefcase className="size-3.5" />
                  {selected.location}
                </div>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                  {selected.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  @{" "}
                  <Link
                    href={selected.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-foreground hover:text-primary hover:underline"
                  >
                    {selected.company}
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                </p>
              </div>
              <span className="rounded-xl border border-border/70 bg-background/60 px-3 py-1.5 font-mono text-xs text-muted-foreground">
                {selected.start} — {selected.end ?? "Present"}
              </span>
            </div>

            <ul className="space-y-2.5">
              {highlight.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 text-sm leading-6 text-muted-foreground"
                >
                  <CheckCircle2 className="mt-1 size-4 shrink-0 text-primary" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2 pt-2">
              {highlight.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-primary/25 bg-primary/10 px-2.5 py-1 font-mono text-[11px] text-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
