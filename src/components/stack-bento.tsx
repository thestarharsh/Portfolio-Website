"use client";

import { Cpu, Database, Layout } from "lucide-react";

const stackGroups = [
  {
    title: "Frontend & UI Architecture",
    subtitle: "Sub-frame motion & resilient state",
    icon: <Layout className="size-4 text-primary" />,
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "TanStack Query", "Redux"],
  },
  {
    title: "Backend & Data Pipelines",
    subtitle: "Type-safe APIs & event ingestion",
    icon: <Database className="size-4 text-primary" />,
    items: ["Node.js", "tRPC", "Drizzle ORM", "Prisma", "PostgreSQL", "MySQL", "Webhooks"],
  },
  {
    title: "Systems, Search & AI",
    subtitle: "Low-latency tooling & agent protocols",
    icon: <Cpu className="size-4 text-primary" />,
    items: ["Rust", "Mmap", "MCP", "Vector Embeddings", "OpenAI / Gemini", "Git", "Linux", "Docker"],
  },
];

export function StackBento() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {stackGroups.map((group) => (
        <div
          key={group.title}
          className="bento-surface p-5 sm:p-6"
        >
          <div className="flex items-center gap-2.5">
            <div className="grid size-8 place-items-center rounded-lg border border-border/70 bg-background/70">
              {group.icon}
            </div>
            <div>
              <h3 className="text-sm font-semibold tracking-tight">{group.title}</h3>
              <p className="text-[11px] text-muted-foreground">{group.subtitle}</p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {group.items.map((item) => (
              <span
                key={item}
                className="rounded-lg border border-border/70 bg-background/60 px-2.5 py-1.5 font-mono text-xs text-muted-foreground"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
