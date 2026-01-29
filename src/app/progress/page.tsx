"use client";

import { useMemo } from "react";
import { useAppState } from "@/context/AppStateContext";
import { Card, BadgePill, ProgressBar } from "@/components/ui";

function computeCareerScore({
  profileCompleteness,
  savedCount,
  appliedCount,
  completedPortfolioCount,
}: {
  profileCompleteness: number;
  savedCount: number;
  appliedCount: number;
  completedPortfolioCount: number;
}): number {
  const base = profileCompleteness * 0.6;
  const savedScore = Math.min(savedCount * 5, 30);
  const appliedScore = Math.min(appliedCount * 10, 40);
  const portfolioScore = Math.min(completedPortfolioCount * 15, 45);

  return Math.round(
    Math.min(base + savedScore + appliedScore + portfolioScore, 100)
  );
}

export default function ProgressPage() {
  const {
    state: { profileCompleteness, savedProjectIds, appliedProjectIds, portfolio, gamification },
  } = useAppState();

  const completedPortfolioCount = portfolio.filter(
    (p) => p.status === "completed"
  ).length;

  const careerScore = computeCareerScore({
    profileCompleteness,
    savedCount: savedProjectIds.length,
    appliedCount: appliedProjectIds.length,
    completedPortfolioCount,
  });

  const badges = [
    {
      id: "profile-started",
      label: "Profile Started",
      achieved: gamification.profileCompleted,
      description: "Complete the onboarding wizard.",
    },
    {
      id: "first-save",
      label: "First Save",
      achieved: gamification.firstSave,
      description: "Save your first project.",
    },
    {
      id: "first-application",
      label: "First Application",
      achieved: gamification.firstApplication,
      description: "Mark a project as applied.",
    },
    {
      id: "portfolio-builder",
      label: "Portfolio Builder",
      achieved: gamification.firstPortfolioCompleted,
      description: "Complete at least one portfolio entry.",
    },
  ];

  const nextActions = useMemo(() => {
    const actions: string[] = [];
    if (profileCompleteness < 60) actions.push("Complete onboarding");
    if (savedProjectIds.length < 2) actions.push("Save 2 projects");
    if (completedPortfolioCount < 1)
      actions.push("Finish 1 portfolio entry");
    if (actions.length === 0) actions.push("Keep exploring new projects");
    return actions;
  }, [profileCompleteness, savedProjectIds.length, completedPortfolioCount]);

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-sky-300">
          Progress
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
          Your progress & career score
        </h1>
        <p className="max-w-2xl text-sm text-zinc-300">
          Track how your actions in Riipen Compass translate into readiness for
          internships, co-ops, and early career roles.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1.5fr)]">
        <section className="space-y-4">
          <Card className="space-y-4 border-zinc-800 bg-zinc-950/60 p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold text-zinc-100">
                  Career score
                </p>
                <p className="text-[11px] text-zinc-400">
                  A simple signal that combines completeness, activity, and
                  portfolio depth.
                </p>
              </div>
              <BadgePill tone="info">
                {careerScore} / 100
              </BadgePill>
            </div>
            <div className="space-y-2">
              <ProgressBar value={careerScore} />
              <div className="grid gap-2 text-[11px] text-zinc-300 sm:grid-cols-3">
                <div>
                  <p className="text-zinc-400">Profile</p>
                  <p className="font-medium text-zinc-100">
                    {profileCompleteness}% complete
                  </p>
                </div>
                <div>
                  <p className="text-zinc-400">Activity</p>
                  <p className="font-medium text-zinc-100">
                    {savedProjectIds.length} saved · {appliedProjectIds.length}{" "}
                    applied
                  </p>
                </div>
                <div>
                  <p className="text-zinc-400">Portfolio</p>
                  <p className="font-medium text-zinc-100">
                    {completedPortfolioCount} completed entries
                  </p>
                </div>
              </div>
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
                {badges.filter((b) => b.achieved).length} / {badges.length}{" "}
                unlocked
              </p>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {badges.map((badge) => (
                <div
                  key={badge.id}
                  className={`space-y-1 rounded-xl border px-3 py-2 text-[11px] ${
                    badge.achieved
                      ? "border-emerald-500/70 bg-emerald-500/10 text-emerald-50"
                      : "border-zinc-800 bg-zinc-950/40 text-zinc-300"
                  }`}
                >
                  <p className="font-medium">{badge.label}</p>
                  <p className="text-[10px] opacity-80">{badge.description}</p>
                </div>
              ))}
            </div>
          </Card>
          <Card className="space-y-2 border-zinc-800 bg-zinc-950/60 p-4 text-[11px] text-zinc-300">
            <p className="font-medium text-zinc-100">
              How to move your score
            </p>
            <ul className="mt-1 space-y-1.5">
              <li>Finish onboarding to unlock core profile points.</li>
              <li>Save and apply to projects that genuinely interest you.</li>
              <li>
                Turn applications into completed portfolio entries with strong
                bullet points.
              </li>
            </ul>
          </Card>
        </aside>
      </div>
    </div>
  );
}

