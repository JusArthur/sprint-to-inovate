export type Project = {
  id: string;
  title: string;
  programName: string;
  durationWeeks: number;
  hoursTotal: number;
  paid: boolean;
  tags: string[];
  interests: string[];
  eligibility: {
    minHoursPerWeek?: number;
    maxHoursPerWeek?: number;
    requiredSkills?: string[];
    recommendedProgramFields?: string[];
  };
  description: string;
  deliverables: string[];
  employerType: "Startup" | "SME" | "Enterprise" | "Non-profit" | "Public Sector";
};

export const SKILLS_TAXONOMY: string[] = [
  "JavaScript",
  "TypeScript",
  "React",
  "Node.js",
  "UI/UX Design",
  "Data Analysis",
  "Python",
  "Project Management",
  "Technical Writing",
  "QA Testing",
  "API Integration",
  "Figma",
  "SQL",
  "Marketing",
  "Content Creation",
];

export const PROJECTS: Project[] = [
  {
    id: "p1",
    title: "Landing Page Optimization for EdTech Startup",
    programName: "Level UP",
    durationWeeks: 4,
    hoursTotal: 40,
    paid: true,
    tags: ["JavaScript", "React", "UI/UX Design"],
    interests: ["design", "frontend", "education"],
    eligibility: {
      minHoursPerWeek: 8,
      requiredSkills: ["JavaScript"],
      recommendedProgramFields: ["Application Development", "Web Development"],
    },
    description:
      "Work with a fast-growing EdTech startup to optimize their student landing page, improving clarity, conversion, and accessibility.",
    deliverables: [
      "Audit of current landing page with annotated screenshots",
      "Wireframes for revised hero and call-to-action sections",
      "Implemented changes in React with responsive design",
    ],
    employerType: "Startup",
  },
  {
    id: "p2",
    title: "Analytics Dashboard Prototype for Non-profit",
    programName: "FuturePath",
    durationWeeks: 6,
    hoursTotal: 60,
    paid: false,
    tags: ["Data Analysis", "Python", "SQL"],
    interests: ["social impact", "data"],
    eligibility: {
      minHoursPerWeek: 6,
      requiredSkills: ["Data Analysis"],
      recommendedProgramFields: ["Data Science", "Business Analytics"],
    },
    description:
      "Help a non-profit visualize key program metrics by designing an analytics dashboard and telling the story behind their impact.",
    deliverables: [
      "Cleaned dataset with documentation",
      "Dashboard mockups and user flow",
      "Jupyter notebook or script for generating core charts",
    ],
    employerType: "Non-profit",
  },
  {
    id: "p3",
    title: "Student Job Board Feature for University Career Center",
    programName: "Riipen Campus",
    durationWeeks: 8,
    hoursTotal: 80,
    paid: true,
    tags: ["TypeScript", "React", "API Integration"],
    interests: ["career services", "fullstack"],
    eligibility: {
      minHoursPerWeek: 10,
      requiredSkills: ["TypeScript", "React"],
      recommendedProgramFields: ["Application Development"],
    },
    description:
      "Collaborate with a university career team to design and prototype a new job board experience for students.",
    deliverables: [
      "User journey map for student job discovery",
      "Interactive prototype of job board filters and search",
      "API integration plan document",
    ],
    employerType: "Public Sector",
  },
  {
    id: "p4",
    title: "Product Marketing Content Sprint",
    programName: "Level UP",
    durationWeeks: 3,
    hoursTotal: 30,
    paid: false,
    tags: ["Marketing", "Content Creation", "Technical Writing"],
    interests: ["marketing", "storytelling"],
    eligibility: {
      minHoursPerWeek: 5,
      requiredSkills: ["Content Creation"],
      recommendedProgramFields: ["Marketing", "Communications"],
    },
    description:
      "Support a B2B SaaS company by drafting blogs, social posts, and one-pagers that explain new product features.",
    deliverables: [
      "Content calendar for 3 weeks",
      "Three blog post drafts",
      "Social media copy variations for each launch",
    ],
    employerType: "SME",
  },
  {
    id: "p5",
    title: "Usability Testing for Mobile App",
    programName: "FuturePath",
    durationWeeks: 5,
    hoursTotal: 50,
    paid: true,
    tags: ["UI/UX Design", "Project Management"],
    interests: ["research", "mobile apps"],
    eligibility: {
      minHoursPerWeek: 6,
      recommendedProgramFields: ["Interaction Design", "Human-Computer Interaction"],
    },
    description:
      "Plan and run remote usability tests for a mobile wellness app, then recommend prioritized UX improvements.",
    deliverables: [
      "Test plan and participant screener",
      "Session notes and recordings",
      "Prioritized UX recommendations deck",
    ],
    employerType: "Startup",
  },
  {
    id: "p6",
    title: "QA Testing Pipeline Setup",
    programName: "Level UP",
    durationWeeks: 4,
    hoursTotal: 45,
    paid: true,
    tags: ["QA Testing", "JavaScript"],
    interests: ["quality", "automation"],
    eligibility: {
      minHoursPerWeek: 8,
      requiredSkills: ["QA Testing"],
      recommendedProgramFields: ["Application Development", "Software Engineering"],
    },
    description:
      "Design and implement a lightweight QA process with automated tests for a growing web platform.",
    deliverables: [
      "Test plan and coverage map",
      "Suite of automated tests",
      "QA playbook for future student teams",
    ],
    employerType: "SME",
  },
  {
    id: "p7",
    title: "Content Analytics for Student Blog",
    programName: "Riipen Campus",
    durationWeeks: 4,
    hoursTotal: 32,
    paid: false,
    tags: ["Data Analysis", "Marketing"],
    interests: ["content", "analytics"],
    eligibility: {
      minHoursPerWeek: 6,
      recommendedProgramFields: ["Marketing", "Business Analytics"],
    },
    description:
      "Analyze which content performs best on a student-facing blog and recommend topics for the next quarter.",
    deliverables: [
      "Traffic and engagement report",
      "Persona-based content recommendations",
      "Slide deck summarizing key insights",
    ],
    employerType: "Non-profit",
  },
  {
    id: "p8",
    title: "API Documentation Refresh",
    programName: "Level UP",
    durationWeeks: 3,
    hoursTotal: 25,
    paid: true,
    tags: ["Technical Writing", "API Integration"],
    interests: ["documentation", "developer tools"],
    eligibility: {
      minHoursPerWeek: 5,
      requiredSkills: ["Technical Writing"],
      recommendedProgramFields: ["Application Development", "Technical Communication"],
    },
    description:
      "Audit and improve API docs to make it easier for partner developers to integrate with a platform.",
    deliverables: [
      "Updated reference documentation",
      "New quickstart guides",
      "Checklist for future API releases",
    ],
    employerType: "Enterprise",
  },
  {
    id: "p9",
    title: "Community Engagement Strategy",
    programName: "FuturePath",
    durationWeeks: 6,
    hoursTotal: 48,
    paid: false,
    tags: ["Marketing", "Project Management"],
    interests: ["community", "events"],
    eligibility: {
      minHoursPerWeek: 6,
      recommendedProgramFields: ["Marketing", "Business"],
    },
    description:
      "Design a student ambassador program and engagement calendar for a career services platform.",
    deliverables: [
      "Ambassador role description and onboarding plan",
      "Semester-long engagement calendar",
      "Playbook for tracking and rewarding ambassadors",
    ],
    employerType: "Startup",
  },
  {
    id: "p10",
    title: "Portfolio Website Template Build",
    programName: "Riipen Campus",
    durationWeeks: 4,
    hoursTotal: 36,
    paid: false,
    tags: ["HTML", "CSS", "JavaScript", "UI/UX Design"],
    interests: ["frontend", "design"],
    eligibility: {
      minHoursPerWeek: 6,
      recommendedProgramFields: ["Web Development", "Application Development"],
    },
    description:
      "Create customizable portfolio templates students can use to showcase coursework, projects, and experience.",
    deliverables: [
      "At least two responsive portfolio templates",
      "Documentation on how students can customize content",
      "Accessibility checklist and fixes",
    ],
    employerType: "Public Sector",
  },
  {
    id: "p11",
    title: "SEO Audit for Career Resources",
    programName: "FuturePath",
    durationWeeks: 3,
    hoursTotal: 24,
    paid: false,
    tags: ["Marketing", "Content Creation"],
    interests: ["seo", "writing"],
    eligibility: {
      minHoursPerWeek: 4,
      recommendedProgramFields: ["Marketing", "Communications"],
    },
    description:
      "Review and improve search engine performance for a library of student career resources.",
    deliverables: [
      "SEO audit report",
      "Updated metadata and on-page content suggestions",
      "Guidelines for future content contributions",
    ],
    employerType: "SME",
  },
  {
    id: "p12",
    title: "Career Readiness Workshop Series",
    programName: "Riipen Campus",
    durationWeeks: 5,
    hoursTotal: 40,
    paid: false,
    tags: ["Project Management", "Content Creation", "Public Speaking"],
    interests: ["career coaching", "events"],
    eligibility: {
      minHoursPerWeek: 5,
      recommendedProgramFields: ["Business", "Education"],
    },
    description:
      "Design and pilot a set of workshops to help students prepare for internships and early career roles.",
    deliverables: [
      "Workshop outlines and slide decks",
      "Facilitator guide",
      "Feedback summary and improvement plan",
    ],
    employerType: "Public Sector",
  },
];

