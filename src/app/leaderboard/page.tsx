"use client";

import { useState } from "react";
import { LeaderboardTable, type LeaderboardEntry } from "@/components/leveling";
import { useAppState } from "@/context/AppStateContext";
import { Card } from "@/components/ui";

const MOCK_ENTRIES: LeaderboardEntry[] = [
  {
    id: "you",
    name: "You",
    program: "Application Development",
    xpThisWeek: 320,
    xpAllTime: 840,
    isCurrentUser: true,
  },
  {
    id: "1",
    name: "Amir S.",
    program: "Data Science",
    xpThisWeek: 410,
    xpAllTime: 1220,
  },
  {
    id: "2",
    name: "Bianca L.",
    program: "Marketing",
    xpThisWeek: 290,
    xpAllTime: 910,
  },
  {
    id: "3",
    name: "Carlos R.",
    program: "UX Design",
    xpThisWeek: 260,
    xpAllTime: 780,
  },
  {
    id: "4",
    name: "Devon K.",
    program: "Business Analytics",
    xpThisWeek: 230,
    xpAllTime: 730,
  },
  {
    id: "5",
    name: "Emily T.",
    program: "Computer Science",
    xpThisWeek: 200,
    xpAllTime: 690,
  },
  {
    id: "6",
    name: "Farah N.",
    program: "Communications",
    xpThisWeek: 180,
    xpAllTime: 640,
  },
  {
    id: "7",
    name: "George P.",
    program: "Business",
    xpThisWeek: 170,
    xpAllTime: 610,
  },
  {
    id: "8",
    name: "Hiroko A.",
    program: "Interaction Design",
    xpThisWeek: 160,
    xpAllTime: 580,
  },
  {
    id: "9",
    name: "Isha M.",
    program: "Education",
    xpThisWeek: 150,
    xpAllTime: 540,
  },
];

export default function LeaderboardPage() {
  const {
    state: { xp },
  } = useAppState();
  const [mode, setMode] = useState<"week" | "all">("week");

  const mergedEntries: LeaderboardEntry[] = MOCK_ENTRIES.map((entry) =>
    entry.isCurrentUser
      ? {
          ...entry,
          xpAllTime: xp.totalXp || entry.xpAllTime,
        }
      : entry
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div className="space-y-1.5">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-sky-300">
            Leaderboard
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
            See where you are among learners
          </h1>
          <p className="max-w-2xl text-sm text-zinc-300">
            A lightweight view of how your XP compares with a small cohort of
            mock learners. Use it as a nudge, not a scoreboard.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="text-[11px] text-zinc-400">View</span>
          <div className="inline-flex items-center rounded-full bg-zinc-900 p-1 ring-1 ring-zinc-700/80">
            <button
              type="button"
              onClick={() => setMode("week")}
              className={`rounded-full px-3 py-1 text-[11px] font-medium transition ${
                mode === "week"
                  ? "bg-sky-500 text-white shadow-sm shadow-sky-500/40"
                  : "text-zinc-300 hover:text-white"
              }`}
            >
              This week
            </button>
            <button
              type="button"
              onClick={() => setMode("all")}
              className={`rounded-full px-3 py-1 text-[11px] font-medium transition ${
                mode === "all"
                  ? "bg-sky-500 text-white shadow-sm shadow-sky-500/40"
                  : "text-zinc-300 hover:text-white"
              }`}
            >
              All time
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,2.2fr)_minmax(0,1.3fr)]">
        <LeaderboardTable entries={mergedEntries} mode={mode} />
        <aside className="space-y-4">
          <Card className="space-y-3 border-zinc-800 bg-zinc-950/60 p-4 text-[11px] text-zinc-300">
            <p className="font-medium text-zinc-100">Why this is optional</p>
            <p>
              Leaderboards can be motivating for some learners and stressful for
              others. In this prototype, it is a gentle visualization on top of
              your own XP&mdash;not something that should drive your choices.
            </p>
          </Card>
          <Card className="space-y-3 border-zinc-800 bg-zinc-950/60 p-4 text-[11px] text-zinc-300">
            <p className="font-medium text-zinc-100">Focus on your journey</p>
            <ul className="mt-1 space-y-1.5">
              <li>Use XP and levels as a personal feedback loop.</li>
              <li>Prioritize projects that genuinely support your goals.</li>
              <li>
                Come back to this view occasionally to notice long-term
                progress.
              </li>
            </ul>
          </Card>
        </aside>
      </div>
    </div>
  );
}

