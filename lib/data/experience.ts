// lib/data/experience.ts
// Sourced from Sahil Harish Jadwani's Resume PDF.

export interface ExperienceItem {
  id: string;
  company: string;
  companyUrl?: string;
  role: string;
  type: "Full-time" | "Freelance" | "Contract" | "Internship";
  period: string;
  startDate: string;
  endDate: string | "Present";
  location: string;
  description: string;
  responsibilities: string[];
  achievements: string[];
  skills: string[];
}

export const experience: ExperienceItem[] = [
  {
    id: "1",
    company: "Equitysoft Technologies",
    companyUrl: "#",
    role: "Associate UI/UX Designer",
    type: "Full-time",
    period: "Jul 2025 — Sept 2026",
    startDate: "2025-07",
    endDate: "2026-09",
    location: "Ahmedabad, India",
    description:
      "Worked across 25+ web, mobile, SaaS, and dashboard projects—translating requirements, target user needs, and core features into seamless, reusable product interfaces.",
    responsibilities: [
      "Worked on 25+ web, mobile, SaaS and dashboard projects understanding project requirements, target users, and key features before starting the design process.",
      "Developed user flows for various user types and designed UI screens according to project specifications, resulting in seamless and user-friendly experiences.",
      "Collaborated closely with clients and developers, taking on feedback, sharing regular updates, and ensuring designs matched the final shipped product.",
      "Built and maintained reusable UI components, ensuring consistency across screens and making future updates effortless.",
    ],
    achievements: [
      "Improved usability through user feedback and design iterations—simplifying navigation and eliminating unnecessary steps in critical user journeys.",
      "Used AI-assisted tools (Figma AI, UX Pilot) to speed up early-stage wireframing and quickly explore multiple design directions prior to high-fidelity work.",
    ],
    skills: ["Figma", "Figma AI", "UX Pilot", "SaaS & Dashboards", "Reusable Components", "Design QA"],
  },
  {
    id: "2",
    company: "Uminber Designs",
    companyUrl: "#",
    role: "UI/UX Designer",
    type: "Full-time",
    period: "Dec 2023 — Jun 2025",
    startDate: "2023-12",
    endDate: "2025-06",
    location: "Ahmedabad, India",
    description:
      "Designed websites, SaaS dashboards, mobile interfaces, and brand identities for 15+ client projects spanning eCommerce, SaaS, and service-based platforms.",
    responsibilities: [
      "Designed responsive websites, SaaS dashboards, mobile interfaces, and brand identities across 15+ client projects spanning eCommerce, SaaS, and service platforms.",
      "Led UX research, information architecture, personas, journey maps, and user flows to turn client requirements into user-centered digital experiences.",
    ],
    achievements: [
      "Contributed to a ~25% lift in campaign engagement for repeat clients through user-centered UX architecture and journey mapping.",
    ],
    skills: ["UX Research", "Information Architecture", "Journey Maps", "SaaS Dashboards", "eCommerce", "Branding"],
  },
];
