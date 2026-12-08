// lib/data/skills.ts
// Sourced from Sahil Harish Jadwani's Resume PDF.

export interface SkillCategory {
  name: string;
  skills: Skill[];
}

export interface Skill {
  name: string;
  level: number; // 1–5
}

export interface Tool {
  name: string;
  category: "Design" | "Prototype" | "Research" | "Development" | "Collaboration";
  proficiency: "Expert" | "Proficient" | "Learning";
}

export const skillCategories: SkillCategory[] = [
  {
    name: "Product & UX Design",
    skills: [
      { name: "Product & UI/UX Design", level: 5 },
      { name: "User-Centered Design", level: 5 },
      { name: "Interaction Design", level: 5 },
      { name: "SaaS & Dashboard Design", level: 5 },
      { name: "Responsive Web & Mobile UI", level: 5 },
      { name: "Design Systems & Component Libraries", level: 5 },
    ],
  },
  {
    name: "UX Research & Strategy",
    skills: [
      { name: "User Research & Personas", level: 5 },
      { name: "User Flows & Information Architecture", level: 5 },
      { name: "Customer Journey Mapping", level: 5 },
      { name: "Competitive Analysis & UX Audits", level: 4 },
      { name: "Usability Testing", level: 4 },
      { name: "Design Thinking & Data-Informed Design", level: 5 },
    ],
  },
  {
    name: "Design Process & Tech",
    skills: [
      { name: "Wireframing & Prototyping", level: 5 },
      { name: "High-Fidelity UI & Design Validation", level: 5 },
      { name: "Developer Handoff & Design QA", level: 5 },
      { name: "Figma AI & UX Pilot Workflows", level: 5 },
      { name: "HTML / CSS", level: 4 },
      { name: "JavaScript", level: 3 },
    ],
  },
];

export const tools: Tool[] = [
  { name: "Figma", category: "Design", proficiency: "Expert" },
  { name: "Figma AI", category: "Design", proficiency: "Expert" },
  { name: "UX Pilot", category: "Prototype", proficiency: "Expert" },
  { name: "Adobe XD", category: "Design", proficiency: "Expert" },
  { name: "Adobe Illustrator", category: "Design", proficiency: "Proficient" },
  { name: "Adobe Photoshop", category: "Design", proficiency: "Proficient" },
  { name: "HTML / CSS", category: "Development", proficiency: "Proficient" },
  { name: "JavaScript", category: "Development", proficiency: "Proficient" },
  { name: "Design Systems", category: "Design", proficiency: "Expert" },
  { name: "Agile Collaboration", category: "Collaboration", proficiency: "Expert" },
];

export const expertise = [
  {
    title: "UI/UX & Product Design",
    description: "End-to-end web, mobile, SaaS, and dashboard experiences built from problem definition through high-fidelity visual polish.",
    icon: "Layers",
  },
  {
    title: "UX Research & Strategy",
    description: "User research, personas, competitive analysis, UX audits, and data-informed design thinking that anchor every product decision.",
    icon: "Package",
  },
  {
    title: "Interaction & Prototyping",
    description: "Clear user flows, rapid wireframing, interactive prototypes, and usability validation to simplify critical journeys.",
    icon: "Zap",
  },
  {
    title: "Design Systems & QA",
    description: "Reusable UI component libraries, design QA, and crisp developer handoffs engineered for long-term scalability.",
    icon: "Grid",
  },
  {
    title: "SaaS & Dashboard UI",
    description: "Translating dense analytical data, requirements, and multi-role workflows into clean, scannable web interfaces.",
    icon: "Globe",
  },
  {
    title: "AI-Assisted & Dev-Ready Craft",
    description: "Using Figma AI, UX Pilot, HTML, CSS, and JavaScript fluency to explore directions fast and ship technically feasible UI.",
    icon: "Code",
  },
];
