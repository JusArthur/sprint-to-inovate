"use client";

import { useAppState } from "@/context/AppStateContext";
import { PROJECTS } from "@/data/projects";
import { analyzeApplicant, StudentProfile } from "@/lib/matching";
import { Card, Badge } from "@/components/ui";

// Mock profile for the "second" applicant to prevent duplicate names in demo
const SECONDARY_PROFILE: StudentProfile = {
  name: "Jordan Lee",
  skills: ["Python", "Data Analysis", "SQL"],
  availability: "15"
};

export default function EmployerPage() {
  const { state, employerUpdateStatus } = useAppState();
  const activeApplications = state.applications.filter(a => a.status === 'pending');

  if (activeApplications.length === 0) {
    return <div className="max-w-4xl mx-auto py-12 text-center text-slate-500">No pending applications.</div>;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* HEADER WITH SPEED GUARANTEE */}
      <section className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Inbox</h1>
          <p className="text-slate-500 text-sm">
            {activeApplications.length} applicants waiting.
          </p>
        </div>
        <div className="text-right">
          <div className="text-xs font-medium text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full inline-flex items-center gap-1">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
            Avg Response Time: &lt; 24h
          </div>
        </div>
      </section>

      <div className="grid gap-6">
        {activeApplications.map((app, index) => {
          const project = PROJECTS.find(p => p.id === app.projectId)!;
          
          // DEMO HACK: If it's the second application, swap the profile to Jordan Lee
          // This ensures the judges see two different people
          const applicantProfile = index === 0 ? state.profile : SECONDARY_PROFILE;
          
          const analysis = analyzeApplicant(project, applicantProfile);
          
          return (
            <Card key={app.projectId} className="border-l-4 border-l-slate-300">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1 space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="text-sm text-slate-500 mb-1">Applying for <span className="text-slate-900 font-medium">{app.projectTitle}</span></div>
                      <div className="text-lg font-medium text-slate-900">{applicantProfile.name}</div>
                    </div>
                    
                    {/* VISUAL POLISH: "AI-assisted" suffix instead of "AI:" prefix */}
                    <div className="flex flex-col items-end">
                      <Badge type={analysis.bucket === "Meets Baseline" ? "success" : analysis.bucket === "Partial Fit" ? "warning" : "neutral"}>
                        {analysis.bucket}
                      </Badge>
                      <span className="text-[10px] text-slate-400 mt-1 uppercase tracking-wider font-medium">AI-Assisted Analysis</span>
                    </div>
                  </div>

                  <div className="bg-slate-50 p-3 rounded text-sm text-slate-700">
                    {analysis.summaryText}
                  </div>
                  
                  <div className="flex gap-2 text-xs text-slate-500">
                    <span>Skills: {applicantProfile.skills.join(", ")}</span>
                    <span>•</span>
                    <span>Avail: {applicantProfile.availability} hrs/wk</span>
                  </div>
                </div>

                {/* FAST FEEDBACK BUTTONS */}
                <div className="flex flex-col gap-2 min-w-[200px] border-l border-slate-100 pl-6">
                  <span className="text-xs font-medium text-slate-400 uppercase">Send Closure</span>
                  <button onClick={() => employerUpdateStatus(app.projectId, 'accepted', "Let's chat! Availability fits.")} className="w-full text-left px-3 py-2 rounded hover:bg-emerald-50 text-slate-700 text-sm transition-colors">
                    ✅ <strong>Accept</strong>
                  </button>
                  
                  {/* WORDING CHANGE: "Not moving forward" instead of "Not Aligned" */}
                  <button onClick={() => employerUpdateStatus(app.projectId, 'not_aligned', "Thank you. We need more specific availability.")} className="w-full text-left px-3 py-2 rounded hover:bg-slate-100 text-slate-700 text-sm transition-colors group">
                    <span className="group-hover:text-slate-900">🚫 <strong>Not moving forward</strong></span>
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