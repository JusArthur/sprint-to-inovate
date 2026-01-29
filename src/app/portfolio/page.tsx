"use client";

import { useMemo, useState } from "react";
import { useAppState } from "@/context/AppStateContext";
import { Card, BadgePill } from "@/components/ui";
import { PROJECTS } from "@/data/projects";

function generateSuggestions({
  projectId,
  whatIDid,
  skillsGained,
}: {
  projectId: string;
  whatIDid: string;
  skillsGained: string[];
}): string[] {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project) return [];

  const base: string[] = [];

  if (project.deliverables.length > 0) {
    base.push(
      `Collaborated on key deliverables including ${project.deliverables
        .slice(0, 2)
        .join(", ")
        .toLowerCase()}.`
    );
  }

  if (skillsGained.length > 0) {
    base.push(
      `Applied and strengthened skills in ${skillsGained
        .join(", ")
        .toLowerCase()}, adapting to real client needs.`
    );
  }

  if (whatIDid.length > 40) {
    base.push(
      "Transformed a loosely defined problem into a concrete, scoped project with clear outcomes."
    );
  }

  base.push(
    "Communicated progress with stakeholders and iterated based on feedback to improve the final result."
  );

  return base;
}

export default function PortfolioPage() {
  const { state, upsertPortfolioEntry, completePortfolioEntry } = useAppState();
  const [activeId, setActiveId] = useState<string | null>(
    state.portfolio[0]?.id ?? null
  );

  const activeEntry = state.portfolio.find((e) => e.id === activeId) ?? null;

  const suggestions = useMemo(() => {
    if (!activeEntry) return [];
    return generateSuggestions({
      projectId: activeEntry.projectId,
      whatIDid: activeEntry.whatIDid,
      skillsGained: activeEntry.skillsGained,
    });
  }, [activeEntry]);

  function updateActiveEntry(
    changes: Partial<NonNullable<typeof activeEntry>>
  ) {
    if (!activeEntry) return;
    const next = { ...activeEntry, ...changes };
    upsertPortfolioEntry(next);
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-sky-300">
          Portfolio
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
          Turn projects into portfolio stories
        </h1>
        <p className="max-w-2xl text-sm text-zinc-300">
          Every time you mark a project as applied, we create a draft entry
          here. Use the helper panel to turn your work into resume-ready
          bullet points.
        </p>
      </div>

      {state.portfolio.length === 0 ? (
        <Card className="border-dashed border-zinc-800 bg-zinc-950/60 p-6 text-sm text-zinc-300">
          <p className="font-medium text-zinc-100">
            No portfolio entries yet.
          </p>
          <p className="mt-1 text-xs text-zinc-400">
            Apply to a project from the Dashboard and we will automatically
            create a draft entry for you.
          </p>
        </Card>
      ) : (
        <div className="grid gap-5 lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1.4fr)]">
          <section className="space-y-4">
            <Card className="space-y-3 border-zinc-800 bg-zinc-950/60 p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-zinc-100">
                    Your entries
                  </p>
                  <p className="text-[11px] text-zinc-400">
                    Drafts are private to you until you&apos;re ready to share.
                  </p>
                </div>
                <BadgePill tone="info">
                  {state.portfolio.filter((e) => e.status === "completed").length}{" "}
                  completed
                </BadgePill>
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1 pt-1">
                {state.portfolio.map((entry) => {
                  const isActive = entry.id === activeId;
                  const project = PROJECTS.find(
                    (p) => p.id === entry.projectId
                  );
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => setActiveId(entry.id)}
                      className={`min-w-[8rem] rounded-xl border px-3 py-2 text-left text-[11px] transition ${
                        isActive
                          ? "border-sky-500 bg-sky-500/10 text-sky-50"
                          : "border-zinc-800 bg-zinc-950/40 text-zinc-200 hover:border-zinc-600 hover:bg-zinc-900"
                      }`}
                    >
                      <p className="line-clamp-2 font-medium">
                        {entry.projectTitle}
                      </p>
                      <p className="mt-1 text-[10px] text-zinc-400">
                        {project?.programName ?? "WIL project"} ·{" "}
                        {entry.status === "completed" ? "Completed" : "Draft"}
                      </p>
                    </button>
                  );
                })}
              </div>
            </Card>

            {activeEntry && (
              <Card className="space-y-4 border-zinc-800 bg-zinc-950/60 p-4">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-zinc-100">
                    {activeEntry.projectTitle}
                  </p>
                  <p className="text-[11px] text-zinc-400">
                    Describe what you did and what you learned. We will help
                    you with phrasing.
                  </p>
                </div>
                <div className="space-y-2 text-xs text-zinc-300">
                  <label className="block text-[11px] text-zinc-400">
                    What did you do?
                  </label>
                  <textarea
                    value={activeEntry.whatIDid}
                    onChange={(e) =>
                      updateActiveEntry({ whatIDid: e.target.value })
                    }
                    rows={4}
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-950/60 px-3 py-2 text-xs text-zinc-100 outline-none ring-0 ring-sky-500/40 focus:border-sky-500 focus:ring-1"
                    placeholder="E.g. Led weekly client check-ins, synthesized user feedback, and translated insights into prioritized design changes..."
                  />
                </div>
                <div className="space-y-2 text-xs text-zinc-300">
                  <label className="block text-[11px] text-zinc-400">
                    Skills you want to highlight
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {PROJECTS.find((p) => p.id === activeEntry.projectId)
                      ?.tags.map((tag) => {
                        const active = activeEntry.skillsGained.includes(tag);
                        return (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => {
                              const exists =
                                activeEntry.skillsGained.includes(tag);
                              const next = exists
                                ? activeEntry.skillsGained.filter(
                                    (t) => t !== tag
                                  )
                                : [...activeEntry.skillsGained, tag];
                              updateActiveEntry({ skillsGained: next });
                            }}
                            className={`rounded-full px-3 py-1 text-[11px] font-medium transition ${
                              active
                                ? "bg-emerald-500 text-white shadow-sm shadow-emerald-500/40"
                                : "bg-zinc-900 text-zinc-200 hover:bg-zinc-800"
                            }`}
                          >
                            {tag}
                          </button>
                        );
                      }) ?? null}
                  </div>
                </div>
                <div className="space-y-2 text-xs text-zinc-300">
                  <label className="block text-[11px] text-zinc-400">
                    Artifacts or links (optional)
                  </label>
                  <input
                    type="text"
                    value={activeEntry.artifacts.join(", ")}
                    onChange={(e) =>
                      updateActiveEntry({
                        artifacts: e.target.value
                          .split(",")
                          .map((v) => v.trim())
                          .filter(Boolean),
                      })
                    }
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-950/60 px-3 py-2 text-xs text-zinc-100 outline-none ring-0 ring-sky-500/40 focus:border-sky-500 focus:ring-1"
                    placeholder="Links to demos, Github repos, slide decks..."
                  />
                </div>
                <div className="flex items-center justify-between pt-2">
                  <p className="text-[11px] text-zinc-400">
                    Status:{" "}
                    <span className="font-medium text-zinc-100">
                      {activeEntry.status === "completed"
                        ? "Completed"
                        : "Draft"}
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={() => completePortfolioEntry(activeEntry.id)}
                    className="inline-flex items-center justify-center rounded-full bg-sky-500 px-4 py-1.5 text-[11px] font-medium text-white shadow-sm shadow-sky-500/40 transition hover:bg-sky-400"
                  >
                    Mark as completed
                  </button>
                </div>
              </Card>
            )}
          </section>

          <aside className="space-y-4">
            <Card className="space-y-3 border-zinc-800 bg-zinc-950/60 p-4 text-xs text-zinc-300">
              <h2 className="text-sm font-semibold text-zinc-100">
                AI-style helper (offline)
              </h2>
              <p className="text-[11px] text-zinc-400">
                Use these suggestions as a starting point. Edit them to sound
                like you and match the roles you are applying to.
              </p>
              {suggestions.length === 0 ? (
                <p className="mt-2 text-[11px] text-zinc-500">
                  Start typing what you did and select skills to see suggested
                  bullet points.
                </p>
              ) : (
                <ul className="mt-2 space-y-1.5">
                  {suggestions.map((s, idx) => (
                    <li
                      key={idx}
                      className="rounded-lg border border-zinc-800 bg-zinc-950/60 p-2 text-[11px]"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              )}
            </Card>
            <Card className="space-y-2 border-zinc-800 bg-zinc-950/60 p-4 text-[11px] text-zinc-300">
              <p className="font-medium text-zinc-100">Pro tip</p>
              <p>
                When you are done refining, copy your favourite bullets into
                your resume, LinkedIn, or a personal portfolio site. Riipen
                Compass keeps everything in one place for you.
              </p>
            </Card>
          </aside>
        </div>
      )}
    </div>
  );
}

