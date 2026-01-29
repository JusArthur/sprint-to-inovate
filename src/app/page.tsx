"use client";

import Link from "next/link";
import { Card, BadgePill, ProgressBar } from "@/components/ui";
import { useAppState } from "@/context/AppStateContext";

export default function Home() {
  const {
    state: { profileCompleteness, savedProjectIds, appliedProjectIds, portfolio },
  } = useAppState();

  const hasStarted = profileCompleteness > 0;

  return (
    <div className="space-y-8">
      <section className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-start">
        <div className="space-y-6">
          <BadgePill tone="info">Student prototype · Work-integrated learning</BadgePill>
          <h1 className="text-balance text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl lg:text-5xl">
            Your compass for{" "}
            <span className="bg-gradient-to-r from-sky-400 via-indigo-400 to-violet-400 bg-clip-text text-transparent">
              real-world projects
            </span>
            .
          </h1>
          <p className="max-w-2xl text-balance text-sm leading-relaxed text-zinc-300 sm:text-base">
            Riipen Compass helps you discover projects that match your skills, interests, and
            availability—while quietly tracking your progress, portfolio, and career readiness
            behind the scenes.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/onboarding"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-sky-500 via-indigo-500 to-violet-500 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-sky-500/25 transition hover:brightness-110"
            >
              {hasStarted ? "Update your profile" : "Start your profile"}
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center rounded-full border border-zinc-700/80 bg-zinc-900/40 px-4 py-2.5 text-sm font-medium text-zinc-100 shadow-sm transition hover:border-zinc-500 hover:bg-zinc-900"
            >
              View matches
            </Link>
          </div>
          <div className="mt-4 max-w-md space-y-2 rounded-2xl border border-sky-500/20 bg-sky-950/30 p-4">
            <div className="flex items-center justify-between text-xs font-medium text-sky-100">
              <span>Profile completeness</span>
              <span>{profileCompleteness}%</span>
            </div>
            <ProgressBar value={profileCompleteness} />
            <p className="mt-1 text-[11px] text-sky-100/80">
              The more context you share, the smarter your project recommendations and portfolio
              suggestions become.
            </p>
          </div>
        </div>
        <Card className="relative overflow-hidden border-sky-900/40 bg-gradient-to-b from-slate-900/60 to-slate-950/90">
          <div className="absolute inset-x-10 -top-24 h-48 rounded-full bg-sky-500/10 blur-3xl" />
          <div className="relative space-y-4 p-5 sm:p-6">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-sky-300">
              Snapshot
            </p>
            <h2 className="text-sm font-semibold text-zinc-50">
              Where you are on your WIL journey
            </h2>
            <div className="grid gap-3 text-xs text-zinc-200 sm:grid-cols-3">
              <div className="rounded-xl border border-zinc-700/60 bg-zinc-900/60 p-3">
                <p className="text-[11px] text-zinc-400">Saved projects</p>
                <p className="mt-1 text-lg font-semibold">{savedProjectIds.length}</p>
              </div>
              <div className="rounded-xl border border-zinc-700/60 bg-zinc-900/60 p-3">
                <p className="text-[11px] text-zinc-400">Applications</p>
                <p className="mt-1 text-lg font-semibold">{appliedProjectIds.length}</p>
              </div>
              <div className="rounded-xl border border-zinc-700/60 bg-zinc-900/60 p-3">
                <p className="text-[11px] text-zinc-400">Portfolio entries</p>
                <p className="mt-1 text-lg font-semibold">{portfolio.length}</p>
              </div>
            </div>
            <div className="mt-3 rounded-xl border border-emerald-500/20 bg-emerald-900/10 p-3 text-[11px] text-emerald-100">
              <p className="font-medium">Suggested next step</p>
              <p className="mt-1">
                {hasStarted
                  ? "Head to your Dashboard to see updated matches based on your profile."
                  : "Complete the 2–3 step onboarding to unlock tailored project matches."}
              </p>
            </div>
          </div>
        </Card>
      </section>
    </div>
  );
}
