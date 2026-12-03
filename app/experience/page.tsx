import type { Metadata } from "next";
import ExperiencePageClient from "@/components/experience/ExperiencePageClient";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Professional experience and career journey of Sahil Jadwani — UI/UX Designer with 3+ years of experience across product design, SaaS and mobile apps.",
};

export default function ExperiencePage() {
  return <ExperiencePageClient />;
}
