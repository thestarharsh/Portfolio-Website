"use client";

import { useStudio } from "@/components/studio-provider";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DATA } from "@/data/resume";
import { Check, Clock, Copy, MapPin } from "lucide-react";
import { useEffect, useState } from "react";

export function BentoIdentityCard() {
  const { playTick } = useStudio();
  const [timeStr, setTimeStr] = useState("--:--:-- IST");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date());
        setTimeStr(`${formatted} IST`);
      } catch {
        setTimeStr("Pune, IN");
      }
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  const copyEmail = () => {
    navigator.clipboard?.writeText(DATA.contact.email);
    setCopied(true);
    playTick("success");
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="bento-surface flex h-full flex-col justify-between p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <Avatar className="size-14 border border-border/80 ring-2 ring-primary/20">
            <AvatarImage src={DATA.avatarUrl} alt={DATA.name} />
            <AvatarFallback>{DATA.initials}</AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="text-base font-semibold tracking-tight">{DATA.name}</p>
            <p className="whitespace-nowrap font-mono text-[11px] text-muted-foreground">
              Frontend · Systems · AI
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] text-emerald-400">
          <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" />
          ONLINE
        </span>
      </div>

      <div className="my-5 grid grid-cols-3 gap-2">
        {[
          { value: "2+", label: "Years" },
          { value: "7+", label: "Shipped" },
          { value: "1000+", label: "DSA" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-border/60 bg-background/50 p-2.5 text-center"
          >
            <p className="font-mono text-base font-semibold text-foreground">{stat.value}</p>
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      <div className="space-y-2.5 border-t border-border/60 pt-4 font-mono text-xs text-muted-foreground">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <MapPin className="size-3.5 text-primary" /> Pune, India
          </span>
          <span className="flex items-center gap-1.5 text-foreground">
            <Clock className="size-3 text-muted-foreground" /> {timeStr}
          </span>
        </div>

        <button
          type="button"
          onClick={copyEmail}
          className="flex w-full items-center justify-between rounded-xl border border-border/70 bg-background/60 px-3 py-2 text-left text-xs transition-colors hover:border-primary/40 hover:text-foreground"
        >
          <span className="truncate">{DATA.contact.email}</span>
          <span className="ml-2 inline-flex shrink-0 items-center gap-1 text-[10px] text-primary">
            {copied ? (
              <>
                <Check className="size-3 text-emerald-400" /> Copied
              </>
            ) : (
              <>
                <Copy className="size-3" /> Copy
              </>
            )}
          </span>
        </button>
      </div>
    </div>
  );
}
