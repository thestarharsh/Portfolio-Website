import { BentoIdentityCard } from "@/components/bento-telemetry";
import { CodingProfiles } from "@/components/coding-profiles";
import { CommitActivityCard } from "@/components/commit-activity-card";
import { DoomsdaySigil } from "@/components/doomsday-sigil";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { HeroActions } from "@/components/hero-actions";
import { InstagrepSandbox } from "@/components/instagrep-sandbox";
import { ProjectsShowcase } from "@/components/projects-showcase";
import { StackBento } from "@/components/stack-bento";
import { getBlogPosts } from "@/data/blog";
import { DATA } from "@/data/resume";
import { formatDate } from "@/lib/utils";
import { ArrowUpRight, Mail } from "lucide-react";
import Link from "next/link";

export default async function Page() {
  const posts = await getBlogPosts();
  const latestPosts = posts
    .sort((a, b) =>
      new Date(a.metadata.publishedAt) > new Date(b.metadata.publishedAt) ? -1 : 1
    )
    .slice(0, 2);

  return (
    <main className="flex min-h-screen flex-col gap-20 pb-20 pt-24 sm:gap-24 sm:pt-28">
      {/* HERO */}
      <section id="about" className="scroll-mt-28 space-y-10">
        <div className="grid items-center gap-10 lg:grid-cols-[1.4fr_0.6fr]">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/35 bg-primary/10 px-3 py-1 text-primary">
                <span className="size-1.5 rounded-full bg-primary" />
                Software Engineer · Osmos
              </span>
              <span className="rounded-full border border-border/80 bg-card px-3 py-1 text-muted-foreground">
                Ex Founding Engineer · OsmosX
              </span>
              <span className="hidden rounded-full border border-border/80 bg-card px-3 py-1 text-muted-foreground sm:inline-block">
                Pune, India
              </span>
            </div>

            <h1 className="max-w-3xl text-4xl font-semibold leading-[1.04] tracking-[-0.04em] sm:text-6xl">
              <span className="doom-metal-text">Building </span>
              <span className="font-serif font-normal italic text-primary">
                high-craft
              </span>
              <span className="doom-metal-text"> interfaces &amp; low-latency systems.</span>
            </h1>

            <p className="max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
              I&apos;m <span className="font-medium text-foreground">{DATA.name}</span> — Software
              Engineer at{" "}
              <Link
                href="https://osmos.ai"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-foreground underline decoration-primary/50 underline-offset-4 hover:text-primary"
              >
                Osmos
              </Link>
              , working on scalable <span className="text-foreground">Micro-Frontend</span>{" "}
              architecture and AI-driven adtech interfaces. Author of{" "}
              <span className="font-mono text-primary">instagrep</span>, a sparse n-gram Rust
              search engine with MCP support.
            </p>

            <HeroActions />
          </div>

          <div className="hidden lg:block">
            <DoomsdaySigil />
          </div>
        </div>

        {/* Telemetry & Live GitHub Activity */}
        <div className="grid gap-5 lg:grid-cols-[0.9fr_1.4fr]">
          <BentoIdentityCard />
          <CommitActivityCard />
        </div>
      </section>

      {/* INTERACTIVE INSTAGREP PLAYGROUND */}
      <section id="opensource" className="scroll-mt-28">
        <InstagrepSandbox />
      </section>

      {/* EXPERIENCE & EDUCATION */}
      <section id="experience" className="scroll-mt-28 space-y-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
              Experience
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              Production impact,{" "}
              <span className="font-serif font-normal italic text-primary">
                measured.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-xs leading-6 text-muted-foreground sm:text-sm">
            Ex Founding Engineer @ OsmosX · Campaign Review · Content Cop AI Agent.
          </p>
        </div>

        <ExperienceTimeline />
      </section>

      {/* SELECTED WORK */}
      <section id="projects" className="scroll-mt-28 space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
              Selected Work
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              Products shipped{" "}
              <span className="font-serif font-normal italic text-primary">
                end to end.
              </span>
            </h2>
          </div>
          <Link
            href={DATA.contact.social.GitHub.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground transition-colors hover:text-primary"
          >
            All repositories on GitHub <ArrowUpRight className="size-3.5" />
          </Link>
        </div>

        <ProjectsShowcase />
      </section>

      {/* TECHNICAL STACK & CODING PROFILES */}
      <section id="stack" className="scroll-mt-28 space-y-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            Technical Stack
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            Tools for moving from{" "}
            <span className="font-serif font-normal italic text-primary">
              idea to production.
            </span>
          </h2>
        </div>

        <StackBento />

        <div className="space-y-3 pt-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            Competitive Programming (1000+ Problems Solved)
          </p>
          <CodingProfiles profiles={DATA.codingProfiles} />
        </div>
      </section>

      {/* WRITING */}
      {latestPosts.length > 0 && (
        <section id="writing" className="scroll-mt-28 space-y-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                Writing
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                Engineering{" "}
                <span className="font-serif font-normal italic text-primary">
                  notes.
                </span>
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground transition-colors hover:text-primary"
            >
              Read all posts <ArrowUpRight className="size-3.5" />
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {latestPosts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group block">
                <div className="bento-surface flex h-full flex-col justify-between p-6 transition-transform duration-200 hover:-translate-y-0.5">
                  <div>
                    <div className="flex items-center justify-between font-mono text-[11px] text-muted-foreground">
                      <span>{formatDate(post.metadata.publishedAt)}</span>
                      <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                    </div>
                    <h3 className="mt-3 text-lg font-semibold tracking-tight transition-colors group-hover:text-primary">
                      {post.metadata.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-6 text-muted-foreground sm:text-sm">
                      {post.metadata.summary}
                    </p>
                  </div>
                  <div className="mt-4 border-t border-border/50 pt-3 font-mono text-[11px] text-primary">
                    Read article →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* CONTACT */}
      <section id="contact" className="scroll-mt-28">
        <div className="bento-surface p-8 text-center sm:p-12">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Contact</p>
          <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
            Let&apos;s build something useful.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
            Have a frontend architecture challenge, AI agent interface, or systems project? Reach
            out directly or press{" "}
            <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
              ⌘K
            </kbd>{" "}
            anywhere to navigate.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={`mailto:${DATA.contact.email}`}
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              <Mail className="size-4" /> {DATA.contact.email}
            </Link>
            <Link
              href={DATA.contact.social.X.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-border/80 bg-background/60 px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary/50"
            >
              DM on X (@harshjaindev) <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
