"use client";

import { useAppState } from "@/context/AppStateContext";
import { PROJECTS } from "@/data/projects";
import { analyzeApplicant, FitBucket } from "@/lib/matching";
import { Card, Badge } from "@/components/ui";

export default function EmployerPage() {
  const { state, employerUpdateStatus } = useAppState();

  // For this demo, we assume the Employer owns ALL projects and sees ALL applications.
  // In reality, this would be filtered by the logged-in employer.
  const activeApplications = state.applications.filter(a => a.status === 'pending');

  if (activeApplications.length === 0) {
    return (
      <div className="max-w-4xl mx-auto py-12 text-center text-slate-500">
        No pending applications to review.
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <section>
        <h1 className="text-2xl font-semibold text-slate-900">Inbox</h1>
        <p className="text-slate-500 text-sm">
          {activeApplications.length} applicants waiting for feedback. 
          AI has pre-bucketed them for faster review.
        </p>
      </section>

      <div className="grid gap-6">
        {activeApplications.map((app) => {
          const project = PROJECTS.find(p => p.id === app.projectId)!;
          const analysis = analyzeApplicant(project, state.profile);
          
          return (
            <Card key={app.projectId} className="border-l-4 border-l-slate-300">
              <div className="flex flex-col md:flex-row gap-6">
                
                {/* 1. Applicant Summary (AI Generated) */}
                <div className="flex-1 space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="text-sm text-slate-500 mb-1">Applying for <span className="text-slate-900 font-medium">{app.projectTitle}</span></div>
                      <div className="text-lg font-medium text-slate-900">{state.profile.name}</div>
                    </div>
                    {/* Visual Bucket Indicator */}
                    <Badge type={
                      analysis.bucket === "Meets Baseline" ? "success" : 
                      analysis.bucket === "Partial Fit" ? "warning" : "error"
                    }>
                      AI: {analysis.bucket}
                    </Badge>
                  </div>

                  <div className="bg-slate-50 p-3 rounded text-sm text-slate-700">
                    <span className="font-semibold text-slate-900 text-xs uppercase tracking-wide mr-2">Analysis</span>
                    {analysis.summaryText}
                  </div>
                  
                  <div className="flex gap-2 text-xs text-slate-500">
                    <span>Skills: {state.profile.skills.join(", ")}</span>
                    <span>•</span>
                    <span>Avail: {state.profile.availability} hrs/wk</span>
                  </div>
                </div>

                {/* 2. Fast Feedback Actions */}
                <div className="flex flex-col justify-center gap-2 min-w-[200px] border-l border-slate-100 pl-6">
                  <span className="text-xs font-medium text-slate-400 uppercase">Send Closure</span>
                  
                  <button
                    onClick={() => employerUpdateStatus(app.projectId, 'accepted', "Let's chat! Your availability fits our sprint perfectly.")}
                    className="w-full text-left px-3 py-2 rounded hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 text-sm transition-colors"
                  >
                    ✅ <strong>Accept</strong> <span className="text-xs opacity-75 block">Draft: "Let's chat..."</span>
                  </button>

                  <button
                    onClick={() => employerUpdateStatus(app.projectId, 'not_aligned', "Thank you. We need someone with more specific availability right now.")}
                    className="w-full text-left px-3 py-2 rounded hover:bg-slate-100 text-slate-700 text-sm transition-colors"
                  >
                    🚫 <strong>Not Aligned</strong> <span className="text-xs opacity-75 block">Draft: "Availability mismatch..."</span>
                  </button>
                </div>

              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}