"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Project } from "@/data/projects";
import type { StudentProfile, MatchScore } from "@/lib/matching";
import { computeMatchScore } from "@/lib/matching";
import { PROJECTS } from "@/data/projects";

export type PortfolioEntryStatus = "draft" | "completed";

export type PortfolioEntry = {
  id: string;
  projectId: string;
  projectTitle: string;
  status: PortfolioEntryStatus;
  whatIDid: string;
  skillsGained: string[];
  employerFeedback?: string;
  artifacts: string[];
};

export type GamificationState = {
  profileCompleted: boolean;
  firstSave: boolean;
  firstApplication: boolean;
  firstPortfolioCompleted: boolean;
};

export type XpEventType =
  | "onboarding_complete"
  | "save_project"
  | "apply_project"
  | "complete_portfolio_entry";

export type XpHistoryEntry = {
  id: string;
  type: XpEventType;
  amount: number;
  createdAt: string;
  meta?: {
    projectId?: string;
    entryId?: string;
  };
};

export type XpState = {
  totalXp: number;
  level: number;
  xpToNextLevel: number;
  history: XpHistoryEntry[];
};

export type AppState = {
  profile: StudentProfile | null;
  profileCompleteness: number;
  savedProjectIds: string[];
  appliedProjectIds: string[];
  portfolio: PortfolioEntry[];
  gamification: GamificationState;
  xp: XpState;
};

type AppStateContextValue = {
  state: AppState;
  projects: Project[];
  matches: MatchScore[];
  updateProfile: (profile: StudentProfile) => void;
  toggleSaveProject: (projectId: string) => void;
  markApplied: (projectId: string) => void;
  upsertPortfolioEntry: (entry: PortfolioEntry) => void;
  completePortfolioEntry: (entryId: string) => void;
};

const STORAGE_KEY = "riipen-compass-state-v1";

const defaultState: AppState = {
  profile: null,
  profileCompleteness: 0,
  savedProjectIds: [],
  appliedProjectIds: [],
  portfolio: [],
  gamification: {
    profileCompleted: false,
    firstSave: false,
    firstApplication: false,
    firstPortfolioCompleted: false,
  },
  xp: {
    totalXp: 0,
    level: 1,
    xpToNextLevel: 250,
    history: [],
  },
};

const AppStateContext = createContext<AppStateContextValue | undefined>(
  undefined
);

function calculateProfileCompleteness(profile: StudentProfile | null): number {
  if (!profile) return 0;
  const sections = 5;
  let score = 0;

  if (profile.programField) score++;
  if (profile.skills.length > 0) score++;
  if (profile.interests.length > 0) score++;
  if (profile.availabilityHoursPerWeek > 0) score++;
  if (profile.goals.length > 0) score++;

  return Math.round((score / sections) * 100);
}

function calculateLevelFromXp(totalXp: number): {
  level: number;
  xpToNextLevel: number;
} {
  const xpPerLevel = 250;
  if (totalXp <= 0) {
    return { level: 1, xpToNextLevel: xpPerLevel };
  }
  const level = Math.floor(totalXp / xpPerLevel) + 1;
  const nextLevelXp = level * xpPerLevel;
  const xpToNextLevel = Math.max(0, nextLevelXp - totalXp);
  return { level, xpToNextLevel };
}

function awardXp(
  state: AppState,
  type: XpEventType,
  amount: number,
  meta?: { projectId?: string; entryId?: string }
): AppState {
  if (amount <= 0) return state;
  const totalXp = state.xp.totalXp + amount;
  const { level, xpToNextLevel } = calculateLevelFromXp(totalXp);
  const entry: XpHistoryEntry = {
    id: `xp-${Date.now()}-${state.xp.history.length}`,
    type,
    amount,
    createdAt: new Date().toISOString(),
    meta,
  };

  return {
    ...state,
    xp: {
      totalXp,
      level,
      xpToNextLevel,
      history: [...state.xp.history, entry].slice(-50),
    },
  };
}

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(() => {
    if (typeof window === "undefined") return defaultState;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState;
      const parsed = JSON.parse(raw) as AppState;
      return {
        ...defaultState,
        ...parsed,
      };
    } catch {
      return defaultState;
    }
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const matches = useMemo(() => {
    return PROJECTS.map((project) => computeMatchScore(project, state.profile))
      .sort((a, b) => b.score - a.score)
      .slice(0, PROJECTS.length);
  }, [state.profile]);

  const value: AppStateContextValue = {
    state,
    projects: PROJECTS,
    matches,
    updateProfile: (profile) => {
      const profileCompleteness = calculateProfileCompleteness(profile);
      setState((prev) => {
        let next: AppState = {
          ...prev,
          profile,
          profileCompleteness,
          gamification: {
            ...prev.gamification,
            profileCompleted: profileCompleteness >= 60,
          },
        };

        if (
          !prev.gamification.profileCompleted &&
          profileCompleteness >= 60
        ) {
          next = awardXp(next, "onboarding_complete", 100);
        }

        return next;
      });
    },
    toggleSaveProject: (projectId) => {
      setState((prev) => {
        const isSaved = prev.savedProjectIds.includes(projectId);
        const nextSaved = isSaved
          ? prev.savedProjectIds.filter((id) => id !== projectId)
          : [...prev.savedProjectIds, projectId];
        let next: AppState = {
          ...prev,
          savedProjectIds: nextSaved,
          gamification: {
            ...prev.gamification,
            firstSave:
              prev.gamification.firstSave ||
              (!isSaved && nextSaved.length >= 1),
          },
        };

        if (!isSaved) {
          next = awardXp(next, "save_project", 25, { projectId });
        }

        return next;
      });
    },
    markApplied: (projectId) => {
      const project = PROJECTS.find((p) => p.id === projectId);
      if (!project) return;
      setState((prev) => {
        const alreadyApplied = prev.appliedProjectIds.includes(projectId);
        const appliedProjectIds = alreadyApplied
          ? prev.appliedProjectIds
          : [...prev.appliedProjectIds, projectId];

        const existingDraft = prev.portfolio.find(
          (entry) => entry.projectId === projectId
        );

        const newEntries: PortfolioEntry[] = existingDraft
          ? prev.portfolio
          : [
              ...prev.portfolio,
              {
                id: `entry-${projectId}`,
                projectId,
                projectTitle: project.title,
                status: "draft",
                whatIDid: "",
                skillsGained: [],
                artifacts: [],
              },
            ];

        let next: AppState = {
          ...prev,
          appliedProjectIds,
          portfolio: newEntries,
          gamification: {
            ...prev.gamification,
            firstApplication:
              prev.gamification.firstApplication ||
              (!alreadyApplied && appliedProjectIds.length >= 1),
          },
        };

        if (!alreadyApplied) {
          next = awardXp(next, "apply_project", 75, { projectId });
        }

        return next;
      });
    },
    upsertPortfolioEntry: (entry) => {
      setState((prev) => {
        const exists = prev.portfolio.some((e) => e.id === entry.id);
        const portfolio = exists
          ? prev.portfolio.map((e) => (e.id === entry.id ? entry : e))
          : [...prev.portfolio, entry];
        return {
          ...prev,
          portfolio,
        };
      });
    },
    completePortfolioEntry: (entryId) => {
      setState((prev) => {
        const wasCompleted = prev.portfolio.some(
          (entry) => entry.id === entryId && entry.status === "completed"
        );
        const portfolio = prev.portfolio.map((entry) =>
          entry.id === entryId
            ? { ...entry, status: "completed" as PortfolioEntryStatus }
            : entry
        );
        const hasCompleted = portfolio.some(
          (entry) => entry.status === "completed"
        );
        let next: AppState = {
          ...prev,
          portfolio,
          gamification: {
            ...prev.gamification,
            firstPortfolioCompleted:
              prev.gamification.firstPortfolioCompleted || hasCompleted,
          },
        };

        if (!wasCompleted && hasCompleted) {
          const changedEntry = portfolio.find((entry) => entry.id === entryId);
          next = awardXp(next, "complete_portfolio_entry", 150, {
            projectId: changedEntry?.projectId,
            entryId,
          });
        }

        return next;
      });
    },
  };

  return (
    <AppStateContext.Provider value={value}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error("useAppState must be used within AppStateProvider");
  }
  return ctx;
}

