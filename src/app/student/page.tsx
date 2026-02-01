"use client";

import { useAppState } from "@/context/AppStateContext";
import { Card, Badge } from "@/components/ui";

export default function StudentExplorePage() {
  const { state, curatedProjects, applyToProject, hideProject } = useAppState();

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <section className="space-y-2">
        <h1 className="text-2xl font-semibold text-slate-900">Project Recommendations</h1>
        <p className="text-slate-500 text-sm max-w-xl">
          Based on your skills (React, TS) and 20hr availability. 
          We've curated these matches to respect your time.
        </p>
      </section>

      {/* CURATED PROJECTS GRID */}
      <section className="grid md:grid-cols-2 gap-4">
        {curatedProjects.length > 0 ? (
          curatedProjects.map((project) => (
            <Card key={project.id} className="flex flex-col justify-between h-full hover:border-slate-300 transition-colors">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-medium text-slate-900">{project.title}</h3>
                    <p className="text-xs text-slate-500 mt-1">{project.programName}</p>
                  </div>
                  <Badge type="neutral">{Math.round(project.hoursTotal / project.durationWeeks)} hrs/wk</Badge>
                </div>
                <p className="text-sm text-slate-600 line-clamp-2">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="text-xs text-slate-500 bg-slate-50 px-2 py-1 rounded">{tag}</span>
                  ))}
                </div>
              </div>
              <div className="mt-6 flex gap-3 pt-4 border-t border-slate-100">
                <button onClick={() => applyToProject(project.id)} className="flex-1 bg-slate-900 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-slate-800 transition-colors shadow-sm">
                  Quick Apply
                </button>
                <button onClick={() => hideProject(project.id)} className="px-3 py-2 text-slate-400 hover:text-slate-600 text-sm">
                  Skip
                </button>
              </div>
            </Card>
          ))
        ) : (
          <div className="col-span-2 text-center py-12 text-slate-400 bg-slate-50 border border-dashed border-slate-200">
            No more recommendations right now.
          </div>
        )}
      </section>

      {/* FAST FEEDBACK / STATUS SECTION */}
      {state.applications.length > 0 && (
        <section className="pt-8 border-t border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-medium text-slate-900">Application Status</h2>
            <span className="text-xs text-slate-400">Guaranteed response within 24h</span>
          </div>
          
          <div className="space-y-3">
            {state.applications.map((app) => (
              <div key={app.projectId} className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-lg">
                <div>
                  <div className="font-medium text-slate-900">{app.projectTitle}</div>
                  <div className="text-xs text-slate-400 mt-0.5">Applied at {app.submittedAt}</div>
                </div>
                <div className="text-right">
                  {app.status === 'pending' && <span className="text-sm text-slate-500">Reviewing...</span>}
                  
                  {app.status === 'accepted' && (
                    <div className="space-y-1">
                      <Badge type="success">Accepted</Badge>
                      <div className="text-xs text-emerald-700">{app.feedback}</div>
                    </div>
                  )}
                  
                  {(app.status === 'declined' || app.status === 'not_aligned') && (
                    <div className="space-y-1">
                      <Badge type="neutral">Not moving forward</Badge>
                      <div className="text-xs text-slate-500 max-w-xs text-right">{app.feedback}</div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}