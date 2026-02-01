import type { Project } from "@/data/projects";

export type StudentProfile = {
  name: string;
  skills: string[];
  availability: string; // e.g. "20 hours"
};

// Buckets for the Employer AI
export type FitBucket = "Meets Baseline" | "Partial Fit" | "Not Aligned";

export type ApplicationSummary = {
  bucket: FitBucket;
  summaryText: string;
  missingSkills: string[];
};

export function analyzeApplicant(
  project: Project,
  student: StudentProfile
): ApplicationSummary {
  // 1. Analyze Skills
  const requiredSkills = project.tags; // Assuming tags are requirements for this demo
  const matchedSkills = requiredSkills.filter((s) => student.skills.includes(s));
  const missingSkills = requiredSkills.filter((s) => !student.skills.includes(s));
  const matchRatio = matchedSkills.length / Math.max(requiredSkills.length, 1);

  // 2. Analyze Availability (Simple mock logic)
  // Assuming project.hoursTotal / project.durationWeeks approx = weekly hours
  const weeklyHours = Math.round(project.hoursTotal / project.durationWeeks);
  const studentHours = parseInt(student.availability) || 0;
  const isTimeCompatible = studentHours >= weeklyHours;

  let bucket: FitBucket = "Not Aligned";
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
    bucket = "Not Aligned";
    summaryText = "Skills and availability do not currently meet project baseline.";
  }

  return {
    bucket,
    summaryText,
    missingSkills
  };
}