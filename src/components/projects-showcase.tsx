"use client";

import { ProjectCard } from "@/components/project-card";
import { useStudio } from "@/components/studio-provider";
import { Badge } from "@/components/ui/badge";
import { DATA } from "@/data/resume";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Layers, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type Category = "All" | "AI & Automation" | "Full-Stack SaaS" | "Commerce & Motion";

const CATEGORIES: Category[] = [
  "All",
  "AI & Automation",
  "Full-Stack SaaS",
  "Commerce & Motion",
];

// instagrep has its own dedicated flagship playground above, leaving 6 balanced product builds here
const SHOWCASE_PROJECTS = DATA.projects.filter((p) => !p.title.includes("instagrep"));

function getProjectCategory(title: string): Category {
  if (title.includes("Gitsync") || title.includes("Slide")) {
    return "AI & Automation";
  }
  if (title.includes("NewTube") || title.includes("Jira")) {
    return "Full-Stack SaaS";
  }
  return "Commerce & Motion";
}

export function ProjectsShowcase() {
  const { playTick } = useStudio();
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [selectedTitle, setSelectedTitle] = useState<string | null>(null);

  const visibleProjects = useMemo(() => {
    if (activeCategory === "All") return SHOWCASE_PROJECTS;
    return SHOWCASE_PROJECTS.filter((p) => getProjectCategory(p.title) === activeCategory);
  }, [activeCategory]);

  const activeProject = useMemo(
    () => DATA.projects.find((p) => p.title === selectedTitle) ?? null,
    [selectedTitle]
  );

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedTitle(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeProject]);

  return (
    <>
      <div className="space-y-6">
        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex flex-wrap gap-1 rounded-2xl border border-border/70 bg-card/80 p-1">
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    playTick("switch");
                    setActiveCategory(category);
                  }}
                  className={`relative rounded-xl px-3.5 py-1.5 font-mono text-xs transition-colors ${
                    active ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-primary"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          <span className="font-mono text-xs text-muted-foreground">
            {visibleProjects.length} of {SHOWCASE_PROJECTS.length} builds · click any card to inspect
          </span>
        </div>

        {/* Balanced 3x2 Grid */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.title}
              href={project.href}
              title={project.title}
              description={project.description}
              dates={project.dates}
              tags={project.technologies}
              image={project.image}
              video={project.video}
              links={project.links}
              onInspect={() => setSelectedTitle(project.title)}
            />
          ))}
        </div>
      </div>

      {/* Case Study Slide-Over Drawer with accessible dialog role and fixed footer */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedTitle(null)}
            className="fixed inset-0 z-[75] flex justify-end bg-black/65 backdrop-blur-sm"
          >
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label={activeProject.title}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-xl flex-col border-l border-border/80 bg-background shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-border/70 p-6">
                <div>
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-primary">
                    <Layers className="size-3.5" />
                    {getProjectCategory(activeProject.title)} · {activeProject.dates}
                  </div>
                  <h3 className="mt-1.5 text-xl font-semibold tracking-tight sm:text-2xl">
                    {activeProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    playTick("click");
                    setSelectedTitle(null);
                  }}
                  aria-label="Close case study"
                  className="rounded-xl border border-border/70 bg-card p-2 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="flex-1 space-y-6 overflow-y-auto p-6">
                {activeProject.image && (
                  <div className="overflow-hidden rounded-2xl border border-border/70 bg-card">
                    <Image
                      src={activeProject.image}
                      alt={activeProject.title}
                      width={960}
                      height={540}
                      className="w-full object-cover"
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Engineering Overview
                  </p>
                  <p className="text-sm leading-7 text-muted-foreground sm:text-base">
                    {activeProject.description}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Architecture &amp; Technologies
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.technologies.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="rounded-lg border border-border/60 px-3 py-1 font-mono text-xs"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-border/70 bg-card/60 px-6 py-4">
                {activeProject.links.map((link, idx) => (
                  <Link
                    key={idx}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => playTick("click")}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-transform hover:-translate-y-0.5 ${
                      idx === 0
                        ? "bg-primary text-primary-foreground"
                        : "border border-border/80 bg-card text-foreground hover:border-primary/50"
                    }`}
                  >
                    {link.icon}
                    {link.type}
                    <ArrowUpRight className="size-4" />
                  </Link>
                ))}
                {activeProject.links.length === 0 && (
                  <span className="font-mono text-xs text-muted-foreground">
                    Internal / motion showcase build
                  </span>
                )}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
