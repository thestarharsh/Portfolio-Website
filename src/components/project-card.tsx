"use client";

import { useStudio } from "@/components/studio-provider";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

interface ProjectLink {
  icon: React.ReactNode;
  type: string;
  href: string;
}

interface Props {
  title: string;
  href?: string;
  description: string;
  dates: string;
  tags: readonly string[];
  image?: string;
  video?: string;
  links?: readonly ProjectLink[];
  onInspect?: () => void;
}

export function ProjectCard({
  title,
  href,
  description,
  dates,
  tags,
  image,
  video,
  links,
  onInspect,
}: Props) {
  const { playTick } = useStudio();
  const hasFooter = (links && links.length > 0) || (href && href !== "#");

  return (
    <div
      onClick={() => {
        playTick("click");
        onInspect?.();
      }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          playTick("click");
          onInspect?.();
        }
      }}
      className="bento-surface group flex h-full cursor-pointer flex-col text-left transition-transform duration-200 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-primary/50"
    >
      {/* Preview Header with dark-mode toning so light screenshots integrate cleanly */}
      <div className="relative h-44 w-full overflow-hidden border-b border-border/60 bg-background/80">
        {video ? (
          <video
            src={video}
            autoPlay
            loop
            muted
            playsInline
            className="pointer-events-none h-full w-full object-cover object-top"
          />
        ) : image ? (
          <>
            <Image
              src={image}
              alt={title}
              width={640}
              height={360}
              className="h-full w-full object-cover object-top brightness-[0.9] contrast-[1.04] transition-transform duration-300 group-hover:scale-[1.03] group-hover:brightness-95"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-card/75 via-transparent to-black/15" />
          </>
        ) : (
          <div className="flex h-full w-full flex-col justify-between bg-[radial-gradient(circle_at_top_right,hsl(var(--primary)/0.16),transparent_65%)] p-5 font-mono">
            <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-muted-foreground">
              <span>Interactive Motion</span>
              <Sparkles className="size-3.5 text-primary" />
            </div>
            <p className="text-sm font-semibold tracking-tight text-muted-foreground">
              GSAP Scroll &amp; Timing Study
            </p>
          </div>
        )}

        <div className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/75 px-2.5 py-1 font-mono text-[10px] text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          Inspect <ArrowUpRight className="size-3" />
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          {dates}
        </span>
        <h3 className="mt-1 line-clamp-2 min-h-[2.75rem] text-base font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover:text-primary">
          {title}
        </h3>

        <p className="mt-2 line-clamp-3 text-xs leading-6 text-muted-foreground">
          {description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
          {tags.slice(0, 4).map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="rounded-md border border-border/60 bg-secondary/50 px-2 py-0.5 font-mono text-[10px] font-normal"
            >
              {tag}
            </Badge>
          ))}
          {tags.length > 4 && (
            <span className="px-1 font-mono text-[10px] text-muted-foreground">
              +{tags.length - 4}
            </span>
          )}
        </div>

        {hasFooter ? (
          <div className="mt-auto flex items-center justify-between gap-2 border-t border-border/50 pt-4">
            <div className="flex flex-wrap gap-1.5" onClick={(e) => e.stopPropagation()}>
              {links?.map((link, idx) => (
                <Link
                  key={idx}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => playTick("click")}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border/70 bg-background/60 px-2.5 py-1 font-mono text-[11px] text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                >
                  {link.icon}
                  {link.type}
                </Link>
              ))}
            </div>
            {href && href !== "#" && (
              <span className="font-mono text-[10px] text-muted-foreground group-hover:text-primary">
                Case study →
              </span>
            )}
          </div>
        ) : (
          <div className="mt-auto pt-4 font-mono text-[10px] text-muted-foreground group-hover:text-primary">
            Inspect case study →
          </div>
        )}
      </div>
    </div>
  );
}
