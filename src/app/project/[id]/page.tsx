"use client";

import { useParams, useRouter } from "next/navigation";
import { useMemo } from "react";
import { useAppState } from "@/context/AppStateContext";
import { Card, BadgePill, Tag } from "@/components/ui";
import { computeMatchScore, evaluateEligibility } from "@/lib/matching";

export default function ProjectDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const {
    state: { profile, savedProjectIds, appliedProjectIds },
    projects,
    toggleSaveProject,
    markApplied,
  } = useAppState();

  const project = projects.find((p) => p.id === params.id);

  const match = useMemo(
    () => (project ? computeMatchScore(project, profile) : null),
    [project, profile]
  );

  const eligibility = useMemo(
    () => (project ? evaluateEligibility(project, profile) : null),
    [project, profile]
  );

  if (!project) {
    return (
      <div className="space-y-4">
        <p className="text-sm font-medium text-zinc-100">Project not found</p>
        <button
          type="button"
          onClick={() => router.push("/dashboard")}
          className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-4 py-2 text-xs font-medium text-zinc-100 ring-1 ring-zinc-700/80 hover:bg-zinc-800"
        >
          Back to dashboard
        </button>
      </div>
    );
  }

  const isSaved = savedProjectIds.includes(project.id);
  const isApplied = appliedProjectIds.includes(project.id);

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={() => router.back()}
        className="text-xs font-medium text-zinc-400 hover:text-zinc-200"
      >
        ← Back
      </button>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <section className="space-y-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-sky-300">
                Project
              </p>
              <BadgePill tone={project.paid ? "success" : "default"}>
                {project.programName}
                {project.paid && (
                  <span className="ml-1 text-[10px] opacity-80">· Paid</span>
                )}
              </BadgePill>
            </div>
            <h1 className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
              {project.title}
            </h1>
            <p className="text-sm text-zinc-300">{project.description}</p>
            <div className="flex flex-wrap gap-1.5 pt-2">
              {project.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
          </div>

          <Card className="space-y-3 border-zinc-800 bg-zinc-950/60 p-4">
            <h2 className="text-sm font-semibold text-zinc-100">
              What you will work on
            </h2>
            <ul className="mt-1 space-y-1.5 text-xs text-zinc-300">
              {project.deliverables.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-[6px] h-1 w-1 rounded-full bg-sky-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="space-y-3 border-zinc-800 bg-zinc-950/60 p-4 text-xs text-zinc-300">
            <h2 className="text-sm font-semibold text-zinc-100">
              Project details
            </h2>
            <dl className="grid gap-x-4 gap-y-2 sm:grid-cols-2">
              <div>
                <dt className="text-[11px] text-zinc-400">Duration</dt>
                <dd className="text-xs">
                  {project.durationWeeks} weeks · {project.hoursTotal} hours
                  total
                </dd>
              </div>
              <div>
                <dt className="text-[11px] text-zinc-400">Employer type</dt>
                <dd className="text-xs">{project.employerType}</dd>
              </div>
              <div>
                <dt className="text-[11px] text-zinc-400">Location</dt>
                <dd className="text-xs">Remote / flexible</dd>
              </div>
              <div>
                <dt className="text-[11px] text-zinc-400">Compensation</dt>
                <dd className="text-xs">
                  {project.paid ? "Paid opportunity" : "Unpaid / for-credit"}
                </dd>
              </div>
            </dl>
          </Card>
        </section>

        <aside className="space-y-4">
          <Card className="space-y-3 border-zinc-800 bg-zinc-950/60 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] text-zinc-400">Match score</p>
                <p className="text-lg font-semibold text-zinc-50">
                  {match?.score ?? 0}
                  <span className="text-[11px] font-normal text-zinc-400">
                    {" "}
                    / 100
                  </span>
                </p>
              </div>
              {eligibility && (
                <BadgePill
                  tone={
                    eligibility.status === "Eligible"
                      ? "success"
                      : eligibility.status === "Maybe"
                      ? "warning"
                      : "danger"
                  }
                >
                  {eligibility.status}
                </BadgePill>
              )}
            </div>
            <div className="space-y-1.5 text-[11px] text-zinc-300">
              <p className="font-medium text-zinc-100">Why this was suggested</p>
              <ul className="space-y-1.5">
                {match?.reasons.slice(0, 3).map((reason, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="mt-[6px] h-1 w-1 rounded-full bg-sky-400" />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Card>

          <Card className="space-y-3 border-zinc-800 bg-zinc-950/60 p-4 text-xs text-zinc-300">
            <h2 className="text-sm font-semibold text-zinc-100">
              Eligibility explained
            </h2>
            {eligibility ? (
              <ul className="mt-1 space-y-1.5">
                {eligibility.reasons.map((reason, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="mt-[6px] h-1 w-1 rounded-full bg-zinc-500" />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-[11px] text-zinc-400">
                Complete onboarding to see a breakdown of how you align with this
                opportunity.
              </p>
            )}
          </Card>

          <Card className="space-y-3 border-zinc-800 bg-zinc-950/60 p-4">
            <div className="space-y-2 text-xs text-zinc-300">
              <p className="font-medium text-zinc-100">Take action</p>
              <p className="text-[11px] text-zinc-400">
                Saving helps you shortlist opportunities. Marking as applied will
                also create a draft portfolio entry you can refine later.
              </p>
            </div>
            <div className="flex flex-col gap-2 text-xs">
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
              <button
                type="button"
                onClick={() => markApplied(project.id)}
                className={`inline-flex items-center justify-center rounded-full px-3 py-1.5 text-[11px] font-medium transition ${
                  isApplied
                    ? "bg-sky-600 text-white"
                    : "bg-sky-500 text-white hover:bg-sky-400"
                }`}
              >
                {isApplied ? "Marked as applied" : "Mark as applied"}
              </button>
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
}

