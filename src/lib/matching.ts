import type { Project } from "@/data/projects";

export type StudentProfile = {
  name: string;
  skills: string[];
  availability: string; // e.g. "20"
};

// 1. UPDATED BUCKET NAMES (Softer Language)
export type FitBucket = "Meets Baseline" | "Partial Fit" | "Not a Match";

export type ApplicationSummary = {
  bucket: FitBucket;
  summaryText: string;
  missingSkills: string[];
};

export function analyzeApplicant(
  project: Project,
  student: StudentProfile
): ApplicationSummary {
  const requiredSkills = project.tags; 
  const matchedSkills = requiredSkills.filter((s) => student.skills.includes(s));
  const missingSkills = requiredSkills.filter((s) => !student.skills.includes(s));
  const matchRatio = matchedSkills.length / Math.max(requiredSkills.length, 1);

  const weeklyHours = Math.round(project.hoursTotal / project.durationWeeks);
  const studentHours = parseInt(student.availability) || 0;
  const isTimeCompatible = studentHours >= weeklyHours;

  let bucket: FitBucket = "Not a Match";
  let summaryText = "";

  if (matchRatio >= 0.75 && isTimeCompatible) {
    bucket = "Meets Baseline";
    summaryText = "Strong skill overlap; availability aligns with project scope.";
  } else if (matchRatio >= 0.5 || (matchRatio >= 0.3 && isTimeCompatible)) {
    bucket = "Partial Fit";
    summaryText = isTimeCompatible 
      ? `Has core availability but missing specific tech: ${missingSkills.slice(0,2).join(", ")}.`
      : "Good skill match, but availability may be tight.";
  } else {
    bucket = "Not a Match"; // Updated from "Not Aligned"
    summaryText = "Skills and availability do not currently meet project baseline.";
  }

  return { bucket, summaryText, missingSkills };
}