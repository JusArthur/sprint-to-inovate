"use client";

import Link from "next/link";
import { useAppState } from "@/context/AppStateContext";
import { Card, BadgePill, Tag } from "@/components/ui";

export default function DashboardPage() {
  const {
    state: { profile, profileCompleteness, savedProjectIds },
    projects,
    matches,
    toggleSaveProject,
  } = useAppState();

  const hasProfile = !!profile;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div className="space-y-1.5">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-sky-300">
            Dashboard
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
            Best matches for you
          </h1>
          <p className="max-w-2xl text-sm text-zinc-300">
            {hasProfile
              ? "Based on your profile, we scored each project by skills, interests, and availability."
              : "Complete onboarding to unlock personalized matches. For now, here are featured projects."}
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <div className="text-right">
            <p className="text-[11px] text-zinc-400">Profile completeness</p>
            <p className="text-sm font-medium text-zinc-100">
              {profileCompleteness}%{" "}
              <span className="text-[11px] text-zinc-400">ready</span>
            </p>
          </div>
          <Link
            href="/onboarding"
            className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-3 py-1.5 text-[11px] font-medium text-zinc-100 ring-1 ring-zinc-700/80 transition hover:bg-zinc-800 hover:ring-zinc-500"
          >
            {hasProfile ? "Edit profile" : "Start profile"}
          </Link>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.2fr)]">
        <section className="space-y-3">
          {matches.map((match) => {
            const project = projects.find((p) => p.id === match.projectId);
            if (!project) return null;
            const isSaved = savedProjectIds.includes(project.id);

            return (
              <Card
                key={project.id}
                className="flex flex-col gap-4 border-zinc-800/80 bg-zinc-950/60 p-4 sm:flex-row sm:items-stretch sm:p-5"
              >
                <div className="flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-sm font-semibold text-zinc-50 sm:text-base">
                      {project.title}
                    </h2>
                    <BadgePill tone={project.paid ? "success" : "default"}>
                      {project.programName}
                      {project.paid && (
                        <span className="ml-1 text-[10px] opacity-80">· Paid</span>
                      )}
                    </BadgePill>
                  </div>
                  <p className="text-xs text-zinc-400 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 4).map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </div>
                  <div className="mt-2 grid gap-2 text-[11px] text-zinc-300 sm:grid-cols-2">
                    <div>
                      <p className="mb-1 text-[11px] font-medium text-zinc-400">
                        Why this matches you
                      </p>
                      <ul className="space-y-0.5">
                        {match.reasons.slice(0, 3).map((reason, idx) => (
                          <li key={idx} className="flex gap-1.5">
                            <span className="mt-[3px] h-1 w-1 rounded-full bg-sky-400" />
                            <span>{reason}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="mb-1 text-[11px] font-medium text-zinc-400">
                        Eligibility status
                      </p>
                      <BadgePill
                        tone={
                          match.eligibility.status === "Eligible"
                            ? "success"
                            : match.eligibility.status === "Maybe"
                            ? "warning"
                            : "danger"
                        }
                      >
                        {match.eligibility.status}
                      </BadgePill>
                      <p className="mt-1 text-[11px] text-zinc-400 line-clamp-2">
                        {match.eligibility.reasons[0]}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex w-full flex-col justify-between gap-3 border-t border-zinc-900 pt-3 text-xs sm:w-40 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
                  <div className="space-y-1">
                    <p className="text-[11px] text-zinc-400">Match score</p>
                    <p className="text-lg font-semibold text-zinc-50">
                      {match.score}
                      <span className="text-[11px] font-normal text-zinc-400">
                        {" "}
                        / 100
                      </span>
                    </p>
                    <p className="text-[11px] text-zinc-500">
                      {project.durationWeeks} weeks · {project.hoursTotal} hrs
                      total
                    </p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => toggleSaveProject(project.id)}
                      className={`inline-flex items-center justify-center rounded-full px-3 py-1.5 text-[11px] font-medium transition ${
                        isSaved
                          ? "bg-emerald-500 text-white shadow-sm shadow-emerald-500/40"
                          : "bg-zinc-900 text-zinc-100 ring-1 ring-zinc-700/80 hover:bg-zinc-800"
                      }`}
                    >
                      {isSaved ? "Saved" : "Save project"}
                    </button>
                    <Link
                      href={`/project/${project.id}`}
                      className="inline-flex items-center justify-center rounded-full bg-sky-500 px-3 py-1.5 text-[11px] font-medium text-white shadow-sm shadow-sky-500/40 transition hover:bg-sky-400"
                    >
                      View details
                    </Link>
                  </div>
                </div>
              </Card>
            );
          })}
          {matches.length === 0 && (
            <Card className="border-dashed border-zinc-800 bg-zinc-950/60 p-6 text-sm text-zinc-300">
              No projects are available yet. Check back soon!
            </Card>
          )}
        </section>
        <aside className="space-y-4">
          <Card className="border-zinc-800/80 bg-zinc-950/70 p-4">
            <h2 className="text-xs font-semibold text-zinc-100">
              How scores are calculated
            </h2>
            <ul className="mt-2 space-y-1.5 text-[11px] text-zinc-300">
              <li>+10 pts per overlapping skill</li>
              <li>+8 pts per overlapping interest</li>
              <li>+10–20 pts for availability fit</li>
              <li>+5 pts if the project is paid</li>
              <li>+10 pts if you are a strong eligibility fit</li>
              <li>-20 pts if eligibility is currently limited</li>
            </ul>
          </Card>
          <Card className="border-zinc-800/80 bg-zinc-950/70 p-4 text-[11px] text-zinc-300">
            <p className="font-medium text-zinc-100">Quick tips</p>
            <ul className="mt-1.5 space-y-1.5">
              <li>Refine your skills & interests in onboarding for sharper matches.</li>
              <li>Save interesting projects to unlock badges and portfolio drafts.</li>
              <li>Applications automatically create portfolio entry drafts for you.</li>
            </ul>
          </Card>
        </aside>
      </div>
    </div>
  );
}

