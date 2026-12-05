"use client";

import { useStudio, THEME_PRESETS } from "@/components/studio-provider";
import { DATA } from "@/data/resume";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  FileText,
  FolderKanban,
  Github,
  Home,
  Linkedin,
  Mail,
  NotebookPen,
  Palette,
  Search,
  Terminal,
} from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useEffect, useMemo, useRef, useState } from "react";

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: React.ReactNode;
  keywords: string;
  action: () => void;
}

export function CommandPalette() {
  const {
    commandOpen,
    setCommandOpen,
    preset,
    setPreset,
    playTick,
  } = useStudio();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (commandOpen) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [commandOpen]);

  const items: CommandItem[] = useMemo(() => {
    const navigateTo = (href: string) => {
      playTick("click");
      setCommandOpen(false);
      if (href.startsWith("http") || href.endsWith(".pdf")) {
        window.open(href, "_blank", "noopener,noreferrer");
      } else {
        router.push(href);
      }
    };

    const navCommands: CommandItem[] = [
      {
        id: "nav-home",
        group: "Navigation",
        label: "Go to Overview",
        hint: "Home",
        icon: <Home className="size-4" />,
        keywords: "home overview hero top",
        action: () => navigateTo("/#about"),
      },
      {
        id: "nav-instagrep",
        group: "Navigation",
        label: "Open instagrep Playground",
        hint: "Rust · MCP",
        icon: <Terminal className="size-4" />,
        keywords: "instagrep rust search sandbox cli mcp",
        action: () => navigateTo("/#opensource"),
      },
      {
        id: "nav-experience",
        group: "Navigation",
        label: "Experience & Osmos Timeline",
        hint: "Career",
        icon: <Code2 className="size-4" />,
        keywords: "experience work osmos osmosx campaign review content cop",
        action: () => navigateTo("/#experience"),
      },
      {
        id: "nav-projects",
        group: "Navigation",
        label: "Explore Shipped Products",
        hint: "6 builds",
        icon: <FolderKanban className="size-4" />,
        keywords: "projects newtube slide gitsync jira cozygripz",
        action: () => navigateTo("/#projects"),
      },
      {
        id: "nav-blog",
        group: "Navigation",
        label: "Read Engineering Blog",
        hint: "/blog",
        icon: <NotebookPen className="size-4" />,
        keywords: "blog articles writing mdx llm performance",
        action: () => navigateTo("/blog"),
      },
    ];

    const projectCommands: CommandItem[] = DATA.projects.map((p) => ({
      id: `proj-${p.title}`,
      group: "Projects",
      label: p.title,
      hint: p.dates,
      icon: <ArrowUpRight className="size-4" />,
      keywords: `${p.title} ${p.technologies.join(" ")}`,
      action: () => {
        if (p.href && p.href !== "#") {
          navigateTo(p.href);
        } else {
          navigateTo("/#projects");
        }
      },
    }));

    const themeCommands: CommandItem[] = THEME_PRESETS.map((t) => ({
      id: `theme-${t.id}`,
      group: "Theme",
      label: `Switch theme to ${t.label}`,
      hint: preset === t.id ? "Active" : t.description,
      icon: (
        <span
          className="size-3.5 rounded-full border border-white/20"
          style={{ backgroundColor: t.swatch }}
        />
      ),
      keywords: `theme preset color ${t.label} ${t.description}`,
      action: () => {
        setPreset(t.id);
        setCommandOpen(false);
      },
    }));

    const actionCommands: CommandItem[] = [
      {
        id: "act-copy-email",
        group: "Actions",
        label: copiedEmail ? "Copied email to clipboard!" : `Copy Email (${DATA.contact.email})`,
        hint: "Clipboard",
        icon: copiedEmail ? <Check className="size-4 text-primary" /> : <Copy className="size-4" />,
        keywords: "email contact copy mail",
        action: () => {
          navigator.clipboard?.writeText(DATA.contact.email);
          setCopiedEmail(true);
          playTick("success");
          setTimeout(() => setCopiedEmail(false), 1800);
        },
      },
      {
        id: "act-resume",
        group: "Actions",
        label: "Open Resume (PDF)",
        hint: "resume.pdf",
        icon: <FileText className="size-4" />,
        keywords: "resume cv pdf download",
        action: () => navigateTo(DATA.resumeUrl),
      },
      {
        id: "act-github",
        group: "Social",
        label: "Open GitHub (@thestarharsh)",
        icon: <Github className="size-4" />,
        keywords: "github source code",
        action: () => navigateTo(DATA.contact.social.GitHub.url),
      },
      {
        id: "act-linkedin",
        group: "Social",
        label: "Open LinkedIn",
        icon: <Linkedin className="size-4" />,
        keywords: "linkedin profile",
        action: () => navigateTo(DATA.contact.social.LinkedIn.url),
      },
      {
        id: "act-mail",
        group: "Social",
        label: "Send Direct Email",
        icon: <Mail className="size-4" />,
        keywords: "mailto send email",
        action: () => {
          playTick("click");
          window.location.href = `mailto:${DATA.contact.email}`;
          setCommandOpen(false);
        },
      },
    ];

    return [...navCommands, ...actionCommands, ...themeCommands, ...projectCommands];
  }, [copiedEmail, playTick, preset, router, setCommandOpen, setPreset]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!commandOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setCommandOpen(false);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].action();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [commandOpen, filtered, selectedIndex, setCommandOpen]);

  return (
    <AnimatePresence>
      {commandOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          className="fixed inset-0 z-[80] flex items-start justify-center bg-black/60 px-4 pt-[12vh] backdrop-blur-sm"
          onClick={() => setCommandOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command Palette"
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -6 }}
            transition={{ duration: 0.15 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-border/80 bg-popover shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-border/70 px-4 py-3.5">
              <Search className="size-4 shrink-0 text-muted-foreground" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command, project, or theme..."
                className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              <kbd className="rounded-md border border-border/80 bg-muted/70 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                ESC
              </kbd>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-muted-foreground">
                  No matching commands for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                <div className="space-y-1">
                  {filtered.map((item, idx) => {
                    const isSelected = idx === selectedIndex;
                    const showGroup = idx === 0 || filtered[idx - 1].group !== item.group;
                    return (
                      <React.Fragment key={item.id}>
                        {showGroup && (
                          <div className="px-2.5 pb-1 pt-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                            {item.group}
                          </div>
                        )}
                        <button
                          type="button"
                          onMouseEnter={() => setSelectedIndex(idx)}
                          onClick={() => item.action()}
                          className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                            isSelected
                              ? "bg-primary/15 text-foreground"
                              : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <span className={isSelected ? "text-primary" : "text-muted-foreground"}>
                              {item.icon}
                            </span>
                            <span className="font-medium text-foreground">{item.label}</span>
                          </span>
                          {item.hint && (
                            <span className="font-mono text-[11px] text-muted-foreground">
                              {item.hint}
                            </span>
                          )}
                        </button>
                      </React.Fragment>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-border/70 bg-muted/30 px-4 py-2 font-mono text-[11px] text-muted-foreground">
              <span className="flex items-center gap-2">
                <Palette className="size-3 text-primary" />
                Theme: <strong className="text-foreground capitalize">{preset}</strong>
              </span>
              <span>↑↓ navigate · ↵ select</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
