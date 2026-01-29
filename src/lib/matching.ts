import type { Project } from "@/data/projects";

export type StudentProfile = {
  programField: string;
  skills: string[];
  interests: string[];
  availabilityHoursPerWeek: number;
  goals: string[];
};

export type EligibilityResult = {
  status: "Eligible" | "Maybe" | "Not eligible";
  reasons: string[];
};

export type MatchScore = {
  projectId: string;
  score: number;
  reasons: string[];
  eligibility: EligibilityResult;
};

export function evaluateEligibility(
  project: Project,
  profile: StudentProfile | null
): EligibilityResult {
  const reasons: string[] = [];

  if (!profile) {
    return {
      status: "Maybe",
      reasons: ["Complete your profile to see detailed eligibility."],
    };
  }

  const rules = project.eligibility;

  if (rules.minHoursPerWeek) {
    if (profile.availabilityHoursPerWeek < rules.minHoursPerWeek) {
      reasons.push(
        `Needs at least ${rules.minHoursPerWeek} hrs/week; you have ${profile.availabilityHoursPerWeek}.`
      );
    } else {
      reasons.push(
        `You meet the minimum availability of ${rules.minHoursPerWeek} hrs/week.`
      );
    }
  }

  if (rules.maxHoursPerWeek) {
    if (profile.availabilityHoursPerWeek > rules.maxHoursPerWeek) {
      reasons.push(
        `Prefers up to ${rules.maxHoursPerWeek} hrs/week; you indicated ${profile.availabilityHoursPerWeek}.`
      );
    } else {
      reasons.push(
        `Your availability fits within the preferred weekly hours (${rules.maxHoursPerWeek}).`
      );
    }
  }

  if (rules.requiredSkills && rules.requiredSkills.length > 0) {
    const missingSkills = rules.requiredSkills.filter(
      (skill) => !profile.skills.includes(skill)
    );
    if (missingSkills.length > 0) {
      reasons.push(
        `Missing recommended skills: ${missingSkills.join(", ")}. Consider highlighting related experience.`
      );
    } else {
      reasons.push(
        `You match the recommended skills: ${rules.requiredSkills.join(", ")}.`
      );
    }
  }

  if (
    rules.recommendedProgramFields &&
    rules.recommendedProgramFields.length > 0
  ) {
    if (rules.recommendedProgramFields.includes(profile.programField)) {
      reasons.push(
        `Your program (${profile.programField}) aligns with this opportunity.`
      );
    } else {
      reasons.push(
        `Designed for ${rules.recommendedProgramFields.join(
          ", "
        )}, but your program is ${profile.programField}.`
      );
    }
  }

  const hasHardBlock = reasons.some((r) => r.startsWith("Needs at least"));

  const status: EligibilityResult["status"] = hasHardBlock
    ? "Not eligible"
    : reasons.length === 0
    ? "Maybe"
    : reasons.some((r) => r.startsWith("Designed for"))
    ? "Maybe"
    : "Eligible";

  return { status, reasons };
}

export function computeMatchScore(
  project: Project,
  profile: StudentProfile | null
): MatchScore {
  if (!profile) {
    return {
      projectId: project.id,
      score: 0,
      reasons: ["Complete onboarding to see tailored matches."],
      eligibility: {
        status: "Maybe",
        reasons: ["Profile not completed yet."],
      },
    };
  }

  let score = 0;
  const reasons: string[] = [];

  const overlappingSkills = project.tags.filter((tag) =>
    profile.skills.includes(tag)
  );
  if (overlappingSkills.length > 0) {
    const skillsScore = overlappingSkills.length * 10;
    score += skillsScore;
    reasons.push(
      `Skill match: ${overlappingSkills.join(", ")} (+${skillsScore} pts).`
    );
  }

  const overlappingInterests = project.interests.filter((interest) =>
    profile.interests.includes(interest)
  );
  if (overlappingInterests.length > 0) {
    const interestScore = overlappingInterests.length * 8;
    score += interestScore;
    reasons.push(
      `Interest match: ${overlappingInterests.join(", ")} (+${interestScore} pts).`
    );
  }

  if (project.durationWeeks > 0) {
    const hoursPerWeek = project.hoursTotal / project.durationWeeks;
    const diff = Math.abs(profile.availabilityHoursPerWeek - hoursPerWeek);
    if (diff <= 2) {
      score += 20;
      reasons.push(
        `Your availability closely fits this project (~${hoursPerWeek.toFixed(
          1
        )} hrs/week). (+20 pts).`
      );
    } else if (diff <= 5) {
      score += 10;
      reasons.push(
        `Your availability is reasonably close (~${hoursPerWeek.toFixed(
          1
        )} hrs/week). (+10 pts).`
      );
    } else {
      reasons.push(
        `This project expects ~${hoursPerWeek.toFixed(
          1
        )} hrs/week; you indicated ${profile.availabilityHoursPerWeek}.`
      );
    }
  }

  if (project.paid) {
    score += 5;
    reasons.push("Paid opportunity (+5 pts).");
  }

  const eligibility = evaluateEligibility(project, profile);

  if (eligibility.status === "Not eligible") {
    score = Math.max(score - 20, 0);
    reasons.push("Eligibility currently limited for your profile (-20 pts).");
  } else if (eligibility.status === "Eligible") {
    score += 10;
    reasons.push("Good eligibility fit (+10 pts).");
  }

  return {
    projectId: project.id,
    score,
    reasons,
    eligibility,
  };
}

