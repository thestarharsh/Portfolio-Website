"use client";

import { useStudio } from "@/components/studio-provider";
import { DATA } from "@/data/resume";
import { Command, Download, Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";

export function HeroActions() {
  const { setCommandOpen, playTick } = useStudio();

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Link
        href={`mailto:${DATA.contact.email}`}
        onClick={() => playTick("click")}
        className="inline-flex items-center gap-2 rounded-xl bg-primary px-3.5 py-2 text-xs font-medium text-primary-foreground transition-transform hover:-translate-y-0.5 sm:text-sm"
      >
        <Mail className="size-3.5" /> Get in touch
      </Link>

      <button
        type="button"
        onClick={() => {
          playTick("click");
          setCommandOpen(true);
        }}
        className="inline-flex items-center gap-1.5 rounded-xl border border-border/80 bg-card px-3 py-2 text-xs font-medium text-foreground transition-colors hover:border-primary/40 sm:text-sm"
      >
        <Command className="size-3.5 text-primary" />
        <span>Command</span>
        <kbd className="rounded border border-border/70 bg-muted/60 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
          ⌘K
        </kbd>
      </button>

      <Link
        href={DATA.contact.social.GitHub.url}
        target="_blank"
        rel="noreferrer"
        onClick={() => playTick("click")}
        className="inline-flex items-center gap-1.5 rounded-xl border border-border/70 bg-card/70 px-3 py-2 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground sm:text-sm"
      >
        <Github className="size-3.5" /> GitHub
      </Link>

      <Link
        href={DATA.contact.social.LinkedIn.url}
        target="_blank"
        rel="noreferrer"
        onClick={() => playTick("click")}
        className="inline-flex items-center gap-1.5 rounded-xl border border-border/70 bg-card/70 px-3 py-2 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground sm:text-sm"
      >
        <Linkedin className="size-3.5" /> LinkedIn
      </Link>

      <Link
        href={DATA.resumeUrl}
        target="_blank"
        rel="noreferrer"
        onClick={() => playTick("click")}
        className="inline-flex items-center gap-1.5 rounded-xl border border-border/70 bg-card/70 px-3 py-2 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground sm:text-sm"
      >
        <Download className="size-3.5" /> Resume
      </Link>
    </div>
  );
}
