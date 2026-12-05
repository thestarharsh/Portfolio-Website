"use client";

import { useStudio } from "@/components/studio-provider";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { FaCode } from "react-icons/fa";
import { SiCodechef, SiCodeforces, SiGeeksforgeeks } from "react-icons/si";

interface CodingProfilesProps {
  profiles: {
    leetcode: string;
    geeksforgeeks: string;
    codechef: string;
    codeforces: string;
  };
}

export function CodingProfiles({ profiles }: CodingProfilesProps) {
  const { playTick } = useStudio();

  const profileLinks = [
    {
      name: "LeetCode",
      url: profiles.leetcode,
      icon: <FaCode className="text-amber-400" />,
      meta: "1000+ Problems",
    },
    {
      name: "CodeForces",
      url: profiles.codeforces,
      icon: <SiCodeforces className="text-rose-400" />,
      meta: "Rated Contests",
    },
    {
      name: "CodeChef",
      url: profiles.codechef,
      icon: <SiCodechef className="text-orange-400" />,
      meta: "Timed Rounds",
    },
    {
      name: "GeeksforGeeks",
      url: profiles.geeksforgeeks,
      icon: <SiGeeksforgeeks className="text-emerald-400" />,
      meta: "DSA Archive",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {profileLinks.map((profile) => (
        <Link
          key={profile.name}
          href={profile.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => playTick("click")}
        >
          <motion.div
            whileHover={{ y: -3 }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
            className="bento-surface group flex items-center justify-between gap-3 p-4 hover:border-primary/40"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="grid size-10 shrink-0 place-items-center rounded-xl border border-border/70 bg-background/60 text-xl">
                {profile.icon}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">{profile.name}</p>
                <p className="truncate font-mono text-[10px] text-muted-foreground">
                  {profile.meta}
                </p>
              </div>
            </div>
            <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
          </motion.div>
        </Link>
      ))}
    </div>
  );
}
