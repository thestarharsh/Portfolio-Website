"use client";

import { useStudio } from "@/components/studio-provider";
import { DATA } from "@/data/resume";
import { ExternalLink, GitCommit } from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ActivityCalendar } from "react-activity-calendar";

type Contribution = {
  date: string;
  count: number;
  level: number;
};

type ContributionsResponse = {
  contributions?: Contribution[];
};

const calendarTheme = {
  light: ["#e5e7eb", "#bfdbfe", "#60a5fa", "#3b82f6", "#1d4ed8"],
  dark: ["#0b160e", "#124221", "#15963b", "#28c246", "#41d54b"],
};

export function CommitActivityCard() {
  const { resolvedTheme } = useTheme();
  const { preset } = useStudio();
  const [contributions, setContributions] = useState<Contribution[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadContributions() {
      try {
        const response = await fetch(
          "https://github-contributions-api.jogruber.de/v4/thestarharsh?y=last",
          { signal: controller.signal }
        );

        if (!response.ok) throw new Error("Unable to load contributions");

        const data = (await response.json()) as ContributionsResponse;
        if (!data.contributions) throw new Error("Invalid contributions response");
        setContributions(data.contributions);
      } catch (requestError) {
        if (requestError instanceof DOMException && requestError.name === "AbortError") return;
        setError(true);
      }
    }

    loadContributions();
    return () => controller.abort();
  }, []);

  const total = contributions?.reduce((sum, day) => sum + day.count, 0) ?? 0;
  const activeDays = contributions?.filter((d) => d.count > 0).length ?? 0;
  const isLight = resolvedTheme === "light" || preset === "paper";

  return (
    <div className="bento-surface p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <GitCommit className="size-4 text-primary" />
            <h2 className="text-sm font-semibold tracking-tight text-foreground">
              Production Output
            </h2>
          </div>
          <p className="mt-1 font-mono text-xs text-muted-foreground">
            github.com/thestarharsh · {activeDays > 0 ? `${activeDays} active days` : "live stream"}
          </p>
        </div>

        <div className="shrink-0 text-right font-mono">
          <p className="text-sm font-semibold text-emerald-400">
            {contributions ? `${total.toLocaleString()} commits` : "-- commits"}
          </p>
          <p className="mt-0.5 text-[10px] uppercase tracking-wider text-muted-foreground">
            Past 12 Months
          </p>
        </div>
      </div>

      <div className="no-scrollbar mt-5 min-h-[116px] overflow-x-auto [&_.react-activity-calendar__scroll-container]:no-scrollbar">
        {contributions ? (
          <ActivityCalendar
            data={contributions}
            blockMargin={2}
            blockSize={7}
            fontSize={10}
            colorScheme={isLight ? "light" : "dark"}
            theme={calendarTheme}
            showColorLegend={false}
            showTotalCount={false}
            showWeekdayLabels
            labels={{ totalCount: "{{count}} contributions in the last year" }}
          />
        ) : (
          <div className="flex min-h-[116px] items-center justify-center font-mono text-xs text-muted-foreground">
            {error ? "Commit history unavailable offline" : "Fetching GitHub activity..."}
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-border/60 pt-3.5">
        <div className="flex items-center gap-2 font-mono text-[10px] text-muted-foreground">
          <span className="size-2 animate-pulse rounded-full bg-emerald-400" />
          Synced from GitHub contributions graph
        </div>
        <Link
          href={DATA.contact.social.GitHub.url}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 font-mono text-[11px] text-primary hover:underline"
        >
          Profile <ExternalLink className="size-3" />
        </Link>
      </div>
    </div>
  );
}
