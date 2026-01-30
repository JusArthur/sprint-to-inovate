"use client";

import { useMemo } from "react";
import { useAppState } from "@/context/AppStateContext";
import { Card } from "@/components/ui";
import { BadgeTile, LevelCard, RewardRow } from "@/components/leveling";

export default function ProgressPage() {
  const {
    state: {
      profileCompleteness,
      savedProjectIds,
      appliedProjectIds,
      portfolio,
      gamification,
      xp,
    },
  } = useAppState();

  const completedPortfolioCount = portfolio.filter(
    (p) => p.status === "completed"
  ).length;

  const nextActions = useMemo(() => {
    const actions: string[] = [];
    if (profileCompleteness < 60) actions.push("Complete onboarding");
    if (savedProjectIds.length < 2) actions.push("Save 2 projects");
    if (completedPortfolioCount < 1)
      actions.push("Finish 1 portfolio entry");
    if (actions.length === 0) actions.push("Keep exploring new projects");
    return actions;
  }, [profileCompleteness, savedProjectIds.length, completedPortfolioCount]);

  const rewards = [
    {
      level: 1,
      title: "Getting Started",
      description: "Set up your profile and explore the first set of matches.",
    },
    {
      level: 2,
      title: "Explorer",
      description: "Actively save projects that match your interests.",
    },
    {
      level: 3,
      title: "Applicant",
      description: "Start applying and tracking your WIL opportunities.",
    },
    {
      level: 4,
      title: "Storyteller",
      description: "Translate your work into completed portfolio entries.",
    },
    {
      level: 5,
      title: "Momentum Builder",
      description: "Sustain activity across multiple projects and terms.",
    },
  ];

  const badges = [
    {
      id: "profile-started",
      label: "Profile Spark",
      description: "You have a clear starting point.",
      unlocked: gamification.profileCompleted,
      howToUnlock: "Complete the onboarding wizard.",
      tier: "bronze" as const,
    },
    {
      id: "first-save",
      label: "Curious Explorer",
      description: "You are collecting projects that resonate.",
      unlocked: gamification.firstSave,
      howToUnlock: "Save at least one project from the dashboard.",
      tier: "bronze" as const,
    },
    {
      id: "first-application",
      label: "First Step Taken",
      description: "You turned interest into action.",
      unlocked: gamification.firstApplication,
      howToUnlock: "Mark a project as applied.",
      tier: "silver" as const,
    },
    {
      id: "portfolio-builder",
      label: "Story Crafter",
      description: "You are turning work into narrative.",
      unlocked: gamification.firstPortfolioCompleted,
      howToUnlock: "Complete one portfolio entry.",
      tier: "silver" as const,
    },
    {
      id: "level-3",
      label: "Momentum",
      description: "You are consistently engaging with WIL.",
      unlocked: xp.level >= 3,
      howToUnlock: "Reach level 3 by earning XP.",
      tier: "silver" as const,
    },
    {
      id: "level-5",
      label: "Rising Talent",
      description: "You are building a meaningful track record.",
      unlocked: xp.level >= 5,
      howToUnlock:
        "Reach level 5 by combining saves, applications and entries.",
      tier: "gold" as const,
    },
    {
      id: "saves-5",
      label: "Signal Seeker",
      description: "You have refined what a good project looks like.",
      unlocked: savedProjectIds.length >= 5,
      howToUnlock: "Save at least 5 projects.",
      tier: "bronze" as const,
    },
    {
      id: "applied-3",
      label: "Active Applicant",
      description: "You are putting yourself forward.",
      unlocked: appliedProjectIds.length >= 3,
      howToUnlock: "Apply to at least 3 projects.",
      tier: "silver" as const,
    },
    {
      id: "portfolio-3",
      label: "Portfolio Architect",
      description: "You are assembling a multi-project story.",
      unlocked: completedPortfolioCount >= 3,
      howToUnlock: "Complete at least 3 portfolio entries.",
      tier: "gold" as const,
    },
    {
      id: "xp-1000",
      label: "Compass Champion",
      description: "You have invested deeply in your journey.",
      unlocked: xp.totalXp >= 1000,
      howToUnlock: "Accumulate 1000 XP across activities.",
      tier: "gold" as const,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-sky-300">
          Progress
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
          Your level & progression
        </h1>
        <p className="max-w-2xl text-sm text-zinc-300">
          See how your actions in Riipen Compass translate into XP, levels,
          and long-term career readiness.
        </p>
      </div>

      <LevelCard level={xp.level} totalXp={xp.totalXp} />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1.5fr)]">
        <section className="space-y-4">
          <Card className="space-y-3 border-zinc-800 bg-zinc-950/60 p-4">
            <p className="text-xs font-semibold text-zinc-100">
              Rewards by level
            </p>
            <div className="mt-1 space-y-2">
              {rewards.map((reward) => (
                <RewardRow
                  key={reward.level}
                  levelRequired={reward.level}
                  title={reward.title}
                  description={reward.description}
                  unlocked={xp.level >= reward.level}
                />
              ))}
            </div>
          </Card>

          <Card className="space-y-3 border-zinc-800 bg-zinc-950/60 p-4">
            <p className="text-xs font-semibold text-zinc-100">
              Next suggested actions
            </p>
            <ul className="mt-1 space-y-1.5 text-[11px] text-zinc-300">
              {nextActions.map((action) => (
                <li key={action} className="flex gap-2">
                  <span className="mt-[6px] h-1 w-1 rounded-full bg-sky-400" />
                  <span>{action}</span>
                </li>
              ))}
            </ul>
          </Card>
        </section>

        <aside className="space-y-4">
          <Card className="space-y-3 border-zinc-800 bg-zinc-950/60 p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-zinc-100">Badges</p>
              <p className="text-[11px] text-zinc-400">
                {badges.filter((b) => b.unlocked).length} / {badges.length}{" "}
                unlocked
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {badges.map((badge) => (
                <BadgeTile
                  key={badge.id}
                  tier={badge.tier}
                  label={badge.label}
                  description={badge.description}
                  unlocked={badge.unlocked}
                  howToUnlock={badge.howToUnlock}
                />
              ))}
            </div>
          </Card>

          <Card className="space-y-2 border-zinc-800 bg-zinc-950/60 p-4 text-[11px] text-zinc-300">
            <p className="font-medium text-zinc-100">How XP is awarded</p>
            <ul className="mt-1 space-y-1.5">
              <li>+100 XP for completing onboarding.</li>
              <li>+25 XP each time you save a project.</li>
              <li>+75 XP when you mark a project as applied.</li>
              <li>+150 XP when you complete a portfolio entry.</li>
            </ul>
          </Card>
        </aside>
      </div>
    </div>
  );
}

