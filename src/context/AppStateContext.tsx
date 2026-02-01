"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { PROJECTS, Project } from "@/data/projects";
import { StudentProfile } from "@/lib/matching";

export type ApplicationStatus = "pending" | "accepted" | "declined" | "not_aligned";

export type Application = {
  projectId: string;
  projectTitle: string;
  status: ApplicationStatus;
  feedback?: string; // "Closure" message
  submittedAt: string;
};

type AppState = {
  profile: StudentProfile;
  applications: Application[];
  hiddenProjectIds: string[]; // For "Not Interested" curation
};

type AppContextType = {
  state: AppState;
  curatedProjects: Project[]; // The AI-curated list
  applyToProject: (projectId: string) => void;
  hideProject: (projectId: string) => void;
  employerUpdateStatus: (projectId: string, status: ApplicationStatus, feedback: string) => void;
};

const AppStateContext = createContext<AppContextType | undefined>(undefined);

// Mock Student Profile
const MOCK_PROFILE: StudentProfile = {
  name: "Alex Rivera",
  skills: ["React", "TypeScript", "Tailwind CSS", "Figma"],
  availability: "20",
};

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>({
    profile: MOCK_PROFILE,
    applications: [],
    hiddenProjectIds: [],
  });

  // STUDENT AI: Curate 3-5 projects based on basic fit, excluding hidden/applied
  const curatedProjects = PROJECTS.filter((p) => {
    if (state.hiddenProjectIds.includes(p.id)) return false;
    if (state.applications.some((a) => a.projectId === p.id)) return false;
    // Simple curation: Must have at least one matching skill tag
    const hasSkill = p.tags.some((tag) => state.profile.skills.includes(tag));
    return hasSkill;
  }).slice(0, 4); // Limit to 4 for "Focus"

  // Action: Student Applies
  const applyToProject = (projectId: string) => {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project) return;
    
    setState((prev) => ({
      ...prev,
      applications: [
        ...prev.applications,
        {
          projectId,
          projectTitle: project.title,
          status: "pending",
          submittedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ],
    }));
  };

  // Action: Student says "Not Interested" (Refines curation)
  const hideProject = (projectId: string) => {
    setState((prev) => ({
      ...prev,
      hiddenProjectIds: [...prev.hiddenProjectIds, projectId],
    }));
  };

  // Action: Employer gives feedback (Closes the loop)
  const employerUpdateStatus = (projectId: string, status: ApplicationStatus, feedback: string) => {
    setState((prev) => ({
      ...prev,
      applications: prev.applications.map((app) =>
        app.projectId === projectId ? { ...app, status, feedback } : app
      ),
    }));
  };

  return (
    <AppStateContext.Provider
      value={{ state, curatedProjects, applyToProject, hideProject, employerUpdateStatus }}
    >
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context) throw new Error("useAppState must be used within AppStateProvider");
  return context;
}