"use client";

import { useStudio } from "@/components/studio-provider";
import { DATA } from "@/data/resume";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Cpu, Search, Sparkles, Terminal } from "lucide-react";
import Link from "next/link";
import React, { useMemo, useState } from "react";

interface CorpusLine {
  file: string;
  line: number;
  code: string;
  trigrams: string;
}

const INDEXED_CORPUS: CorpusLine[] = [
  {
    file: "src/index/sparse_ngram.rs",
    line: 42,
    code: "pub fn search_candidates(&self, pattern: &RegexAst) -> RoaringBitmap {",
    trigrams: "sparse ngram roaring bitmap pruning",
  },
  {
    file: "src/index/mmap_store.rs",
    line: 118,
    code: "let mmap = unsafe { MmapOptions::new().populate().map(&file)? };",
    trigrams: "mmap zero-copy disk-backed postings",
  },
  {
    file: "src/mcp/server.rs",
    line: 67,
    code: "#[tool(description = \"Sub-millisecond regex search across indexed workspace\")]",
    trigrams: "mcp ai agent tool protocol",
  },
  {
    file: "src/cli/ripgrep_compat.rs",
    line: 204,
    code: "pub async fn dispatch_query(flags: RipgrepFlags, query: &str) -> Result<Stats> {",
    trigrams: "ripgrep cli flags async dispatch",
  },
  {
    file: "src/postings/varint.rs",
    line: 89,
    code: "decode_simd_varint(&self.compressed_postings[offset..end], &mut doc_ids);",
    trigrams: "varint simd compressed postings",
  },
  {
    file: "src/engine/verifier.rs",
    line: 151,
    code: "if self.bloom_filter.contains_all(&required_grams) { verify_regex(chunk) }",
    trigrams: "regex verification bloom filter",
  },
];

const PRESET_QUERIES = [
  "MmapOptions",
  "#[tool(",
  "search_candidates",
  "compressed_postings",
];

type Mode = "search" | "terminal";

export function InstagrepSandbox() {
  const { playTick } = useStudio();
  const [mode, setMode] = useState<Mode>("search");
  const [query, setQuery] = useState("MmapOptions");
  const [caseInsensitive, setCaseInsensitive] = useState(true);
  const [mcpMode, setMcpMode] = useState(true);

  const [termInput, setTermInput] = useState("");
  const [termHistory, setTermHistory] = useState<
    { cmd: string; output: string[] }[]
  >([
    {
      cmd: "instagrep --version",
      output: [
        "instagrep 0.4.2 (sparse-ngram + mmap + mcp)",
        "Type `help` for interactive commands.",
      ],
    },
  ]);

  const matches = useMemo(() => {
    const q = query.trim();
    if (!q) return INDEXED_CORPUS;
    return INDEXED_CORPUS.filter((item) => {
      if (caseInsensitive) {
        return (
          item.code.toLowerCase().includes(q.toLowerCase()) ||
          item.file.toLowerCase().includes(q.toLowerCase())
        );
      }
      return item.code.includes(q) || item.file.includes(q);
    });
  }, [query, caseInsensitive]);

  const prunedPercent = useMemo(() => {
    if (!query.trim()) return "0.0%";
    const ratio = Math.max(82, 99.8 - matches.length * 1.4);
    return `${ratio.toFixed(1)}%`;
  }, [matches.length, query]);

  const latencyMs = useMemo(() => {
    if (!query.trim()) return "0.12 ms";
    return `${(0.28 + matches.length * 0.06).toFixed(2)} ms`;
  }, [matches.length, query]);

  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = termInput.trim();
    if (!raw) return;
    playTick("click");

    const cmd = raw.toLowerCase();
    let output: string[] = [];

    if (cmd === "help") {
      output = [
        "Available commands:",
        "  whoami          -> engineer profile & focus",
        "  ls projects     -> list shipped builds",
        "  cat stack.json  -> core frontend & systems stack",
        "  bench           -> simulated n-gram index stats",
        "  clear           -> clear terminal buffer",
      ];
    } else if (cmd === "whoami") {
      output = [
        `${DATA.name} — Software Engineer @ Osmos (${DATA.location})`,
        "Focus: High-Performance Frontend · Distributed Systems · AI Tooling",
        "Milestone: 1000+ DSA problems · Founding engineer on OsmosX",
      ];
    } else if (cmd === "ls projects") {
      output = DATA.projects.map(
        (p, idx) => `0${idx + 1}  ${p.title.padEnd(42, " ")} [${p.dates}]`
      );
    } else if (cmd === "cat stack.json") {
      output = [
        '{ "frontend": ["React", "Next.js", "TypeScript", "Tailwind", "TanStack Query"],',
        '  "backend": ["Node.js", "tRPC", "Drizzle", "Prisma", "PostgreSQL"],',
        '  "systems": ["Rust", "Mmap", "MCP", "Vector Embeddings", "Docker"] }',
      ];
    } else if (cmd === "bench") {
      output = [
        "Indexed corpus: 1.42M LOC | Index footprint: 38.4 MB (mmap)",
        "Query `MmapOptions`: 0.34 ms (99.4% files pruned before regex pass)",
      ];
    } else if (cmd === "clear") {
      setTermHistory([]);
      setTermInput("");
      return;
    } else {
      output = [`command not found: ${raw}. Try \`help\`.`];
    }

    setTermHistory((prev) => [...prev.slice(-5), { cmd: raw, output }]);
    setTermInput("");
  };

  const renderHighlighted = (text: string, needle: string) => {
    const q = needle.trim();
    if (!q) return text;
    const idx = caseInsensitive
      ? text.toLowerCase().indexOf(q.toLowerCase())
      : text.indexOf(q);
    if (idx === -1) return text;
    return (
      <>
        {text.slice(0, idx)}
        <mark className="rounded bg-primary/30 px-0.5 text-foreground">
          {text.slice(idx, idx + q.length)}
        </mark>
        {text.slice(idx + q.length)}
      </>
    );
  };

  return (
    <div className="bento-surface relative p-5 sm:p-8 lg:p-10">
      <div className="grid gap-8 lg:grid-cols-[1.05fr_1.15fr] lg:items-center">
        {/* Left column: Architectural overview */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-primary">
              <Sparkles className="size-3" /> Open Source Flagship
            </span>
            <span className="rounded-full border border-border/70 bg-secondary/60 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
              Rust · Mmap · MCP
            </span>
          </div>

          <div>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              instagrep{" "}
              <span className="font-serif text-4xl font-normal italic text-primary">
                engine
              </span>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
              A low-latency regex search engine built in Rust for developers and AI coding agents.
              Combines a sparse n-gram inverted index with disk-backed <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">mmap</code> lookups, 50+ ripgrep-compatible CLI flags, and a native MCP server.
            </p>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {[
              "Sparse n-gram inverted index",
              "Zero-copy mmap compressed postings",
              "50+ ripgrep-compatible CLI flags",
              "Built-in MCP server for AI agents",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 rounded-xl border border-border/60 bg-background/40 px-3 py-2 text-xs text-muted-foreground"
              >
                <Check className="size-3.5 shrink-0 text-primary" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="https://github.com/thestarharsh/instagrep"
              target="_blank"
              rel="noreferrer"
              onClick={() => playTick("click")}
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Inspect Repository
              <ArrowUpRight className="size-4" />
            </Link>
            <div className="rounded-xl border border-border/70 bg-background/60 px-3 py-2 font-mono text-xs text-muted-foreground break-all">
              $ cargo install --git https://github.com/thestarharsh/instagrep
            </div>
          </div>
        </div>

        {/* Right column: Interactive Sandbox / CLI */}
        <div className="overflow-hidden rounded-2xl border border-border/80 bg-background/85 shadow-inner">
          {/* Sandbox Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 bg-muted/40 px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-rose-500/75" />
              <span className="size-2.5 rounded-full bg-amber-400/75" />
              <span className="size-2.5 rounded-full bg-emerald-400/75" />
              <span className="ml-2 font-mono text-[11px] text-muted-foreground">
                instagrep-playground
              </span>
            </div>

            <div className="flex items-center rounded-lg border border-border/70 bg-background/60 p-0.5">
              {(
                [
                  { id: "search", label: "Live Index", icon: <Search className="size-3" /> },
                  { id: "terminal", label: "Shell", icon: <Terminal className="size-3" /> },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    playTick("switch");
                    setMode(tab.id);
                  }}
                  className={`relative flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                    mode === tab.id ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {mode === tab.id && (
                    <motion.span
                      layoutId="instagrep-tab-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-md bg-secondary shadow-sm"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {tab.icon}
                    {tab.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {mode === "search" ? (
              <motion.div
                key="search-mode"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="space-y-4 p-4"
              >
                {/* Search bar */}
                <div className="flex flex-wrap items-center gap-2 rounded-xl border border-border/80 bg-card/80 px-3 py-2">
                  <Search className="size-4 shrink-0 text-primary" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Try regex or symbol (e.g. MmapOptions)..."
                    className="min-w-[140px] flex-1 bg-transparent font-mono text-xs text-foreground placeholder:text-muted-foreground focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      playTick("click");
                      setCaseInsensitive((v) => !v);
                    }}
                    className={`rounded-md border px-2 py-0.5 font-mono text-[10px] transition-colors ${
                      caseInsensitive
                        ? "border-primary/50 bg-primary/15 text-primary"
                        : "border-border text-muted-foreground"
                    }`}
                  >
                    -i
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playTick("click");
                      setMcpMode((v) => !v);
                    }}
                    className={`rounded-md border px-2 py-0.5 font-mono text-[10px] transition-colors ${
                      mcpMode
                        ? "border-accent/50 bg-accent/15 text-accent"
                        : "border-border text-muted-foreground"
                    }`}
                  >
                    --mcp
                  </button>
                </div>

                {/* Quick pattern pills */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-mono text-[10px] text-muted-foreground">Try:</span>
                  {PRESET_QUERIES.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => {
                        playTick("click");
                        setQuery(preset);
                      }}
                      className={`rounded-md border px-2 py-0.5 font-mono text-[11px] transition-colors ${
                        query === preset
                          ? "border-primary/50 bg-primary/10 text-primary"
                          : "border-border/70 bg-muted/40 text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>

                {/* Results */}
                <div className="max-h-[210px] space-y-2 overflow-y-auto pr-1">
                  {matches.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-border/70 py-8 text-center font-mono text-xs text-muted-foreground">
                      0 candidates matched trigram index for &ldquo;{query}&rdquo;
                    </div>
                  ) : (
                    matches.map((hit) => (
                      <div
                        key={`${hit.file}:${hit.line}`}
                        className="rounded-xl border border-border/60 bg-card/60 p-2.5 font-mono text-[11px] transition-colors hover:border-primary/40"
                      >
                        <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                          <span className="text-primary">
                            {hit.file}:{hit.line}
                          </span>
                          {mcpMode && (
                            <span className="rounded bg-accent/10 px-1.5 py-0.5 text-[9px] text-accent">
                              mcp:json-rpc
                            </span>
                          )}
                        </div>
                        <p className="mt-1 break-all text-foreground">
                          {renderHighlighted(hit.code, query)}
                        </p>
                      </div>
                    ))
                  )}
                </div>

                {/* Telemetry footer */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-3 font-mono text-[11px] text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Cpu className="size-3.5 text-primary" />
                    Pruned <strong className="text-foreground">{prunedPercent}</strong> corpus
                  </span>
                  <span>
                    {matches.length} hits in <strong className="text-emerald-400">{latencyMs}</strong>
                  </span>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="terminal-mode"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="flex h-[325px] flex-col justify-between p-4 font-mono text-xs"
              >
                <div className="space-y-3 overflow-y-auto pr-1">
                  {termHistory.map((entry, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex items-center gap-2 text-primary">
                        <span>~/harsh</span>
                        <span className="text-muted-foreground">$</span>
                        <span className="text-foreground">{entry.cmd}</span>
                      </div>
                      {entry.output.map((line, lineIdx) => (
                        <div key={lineIdx} className="whitespace-pre-wrap pl-3 text-[11px] leading-5 text-muted-foreground">
                          {line}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={handleTerminalSubmit}
                  className="mt-3 flex items-center gap-2 border-t border-border/60 pt-3"
                >
                  <span className="text-primary">~/harsh $</span>
                  <input
                    value={termInput}
                    onChange={(e) => setTermInput(e.target.value)}
                    placeholder="help, whoami, ls projects, bench..."
                    className="flex-1 bg-transparent text-xs text-foreground placeholder:text-muted-foreground focus:outline-none"
                  />
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
