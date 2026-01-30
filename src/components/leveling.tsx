"use client";

import { Card, ProgressBar, BadgePill } from "@/components/ui";

export function LevelCard({
  level,
  totalXp,
}: {
  level: number;
  totalXp: number;
}) {
  const xpPerLevel = 250;
  const currentLevelStart = (level - 1) * xpPerLevel;
  const nextLevelXp = level * xpPerLevel;
  const currentProgress = Math.max(0, totalXp - currentLevelStart);
  const segmentTotal = nextLevelXp - currentLevelStart || xpPerLevel;
  const progressPct = Math.min(
    100,
    Math.round((currentProgress / segmentTotal) * 100)
  );

  return (
    <Card className="relative overflow-hidden border-sky-900/40 bg-gradient-to-br from-slate-900/70 via-slate-950 to-slate-950/90 p-4 sm:p-5">
      <div className="pointer-events-none absolute inset-x-10 -top-24 h-40 rounded-full bg-sky-500/20 blur-3xl" />
      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-sky-300">
            Leveling
          </p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
              Level {level}
            </span>
            <span className="text-xs text-sky-200/90">
              {currentProgress}/{nextLevelXp} XP
            </span>
          </div>
          <p className="text-xs text-zinc-300">
            Earn XP by completing onboarding, saving projects, applying, and
            turning work into portfolio entries.
          </p>
        </div>
        <div className="space-y-2 text-right text-xs">
          <p className="text-[11px] font-medium text-zinc-400">Total XP</p>
          <p className="text-lg font-semibold text-zinc-50">
            {totalXp.toLocaleString("en-US")}
          </p>
          <p className="text-[11px] text-sky-100">
            Next level in{" "}
            <span className="font-semibold">
              {Math.max(0, nextLevelXp - totalXp)} XP
            </span>
          </p>
        </div>
      </div>
      <div className="relative mt-4 space-y-1.5">
        <ProgressBar value={progressPct} />
        <div className="flex justify-between text-[10px] text-zinc-400">
          <span>Level {level}</span>
          <span>Level {level + 1}</span>
        </div>
      </div>
    </Card>
  );
}

export function RewardRow({
  levelRequired,
  title,
  description,
  unlocked,
}: {
  levelRequired: number;
  title: string;
  description: string;
  unlocked: boolean;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-950/60 px-3 py-2.5 text-xs text-zinc-300">
      <div
        className={`flex h-9 w-9 items-center justify-center rounded-full border text-[11px] font-semibold ${
          unlocked
            ? "border-emerald-500/80 bg-emerald-500/15 text-emerald-50"
            : "border-zinc-700 bg-zinc-900 text-zinc-300"
        }`}
      >
        L{levelRequired}
      </div>
      <div className="flex-1 space-y-0.5">
        <p className="font-medium text-zinc-100">{title}</p>
        <p className="text-[11px] text-zinc-400">{description}</p>
      </div>
      <BadgePill tone={unlocked ? "success" : "default"}>
        {unlocked ? "Unlocked" : "Locked"}
      </BadgePill>
    </div>
  );
}

export function BadgeTile({
  tier,
  label,
  description,
  unlocked,
  howToUnlock,
}: {
  tier: "bronze" | "silver" | "gold";
  label: string;
  description: string;
  unlocked: boolean;
  howToUnlock: string;
}) {
  const tierStyles: Record<
    typeof tier,
    { ring: string; bg: string; accent: string }
  > = {
    bronze: {
      ring: "ring-amber-700/60",
      bg: "from-amber-900/50 via-amber-950 to-slate-950",
      accent: "bg-gradient-to-br from-amber-400 via-amber-500 to-amber-700",
    },
    silver: {
      ring: "ring-slate-300/60",
      bg: "from-slate-800/70 via-slate-950 to-slate-950",
      accent: "bg-gradient-to-br from-slate-200 via-slate-300 to-slate-500",
    },
    gold: {
      ring: "ring-yellow-400/70",
      bg: "from-yellow-900/60 via-yellow-950 to-slate-950",
      accent: "bg-gradient-to-br from-yellow-300 via-yellow-400 to-amber-500",
    },
  };

  const style = tierStyles[tier];

  return (
    <div className="relative">
      <div
        className={`group flex h-full flex-col justify-between rounded-2xl border border-zinc-800 bg-gradient-to-br ${style.bg} p-3 ring-1 ${style.ring}`}
      >
        <div className="flex items-center gap-3">
          <div className="relative">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-full ${style.accent} text-xs font-semibold text-slate-950 shadow-lg shadow-black/40`}
            >
              {tier === "bronze" && "B"}
              {tier === "silver" && "S"}
              {tier === "gold" && "G"}
            </div>
          </div>
          <div className="space-y-0.5">
            <p className="text-xs font-semibold text-zinc-50">{label}</p>
            <p className="text-[11px] text-zinc-300">{description}</p>
          </div>
        </div>
        <div className="mt-2 text-[10px] text-zinc-400">
          {unlocked ? (
            <span className="text-emerald-200">Unlocked · Keep going</span>
          ) : (
            <span className="text-zinc-300">
              Locked · <span className="text-zinc-100">How to unlock:</span>{" "}
              {howToUnlock}
            </span>
          )}
        </div>
      </div>
      {!unlocked && (
        <div className="pointer-events-none absolute inset-0 rounded-2xl bg-slate-950/40 backdrop-blur-[1px]" />
      )}
    </div>
  );
}

export type LeaderboardEntry = {
  id: string;
  name: string;
  program: string;
  xpThisWeek: number;
  xpAllTime: number;
  isCurrentUser?: boolean;
};

export function LeaderboardTable({
  entries,
  mode,
}: {
  entries: LeaderboardEntry[];
  mode: "week" | "all";
}) {
  const sorted = [...entries].sort((a, b) => {
    const aXp = mode === "week" ? a.xpThisWeek : a.xpAllTime;
    const bXp = mode === "week" ? b.xpThisWeek : b.xpAllTime;
    return bXp - aXp;
  });

  return (
    <Card className="border-zinc-800 bg-zinc-950/60 p-4">
      <div className="flex items-center justify-between pb-2">
        <p className="text-xs font-semibold text-zinc-100">
          Top learners {mode === "week" ? "this week" : "all time"}
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full border-separate border-spacing-y-1 text-left text-xs">
          <thead>
            <tr className="text-[11px] text-zinc-400">
              <th className="px-2 py-1 font-normal">#</th>
              <th className="px-2 py-1 font-normal">Student</th>
              <th className="px-2 py-1 font-normal">Program</th>
              <th className="px-2 py-1 text-right font-normal">
                {mode === "week" ? "XP (week)" : "XP (all time)"}
              </th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((entry, idx) => {
              const xp = mode === "week" ? entry.xpThisWeek : entry.xpAllTime;
              const isCurrent = entry.isCurrentUser;
              return (
                <tr
                  key={entry.id}
                  className={`rounded-xl bg-zinc-950/60 text-[11px] ${
                    isCurrent
                      ? "ring-1 ring-sky-500/60"
                      : "ring-1 ring-zinc-900/80"
                  }`}
                >
                  <td className="whitespace-nowrap px-2 py-1.5 text-zinc-400">
                    {idx + 1}
                  </td>
                  <td className="whitespace-nowrap px-2 py-1.5 text-zinc-100">
                    {entry.name}
                    {isCurrent && (
                      <span className="ml-1 rounded-full bg-sky-500/20 px-1.5 py-0.5 text-[10px] font-medium text-sky-100">
                        You
                      </span>
                    )}
                  </td>
                  <td className="whitespace-nowrap px-2 py-1.5 text-zinc-400">
                    {entry.program}
                  </td>
                  <td className="whitespace-nowrap px-2 py-1.5 text-right text-zinc-100">
                    {xp.toLocaleString("en-US")}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

