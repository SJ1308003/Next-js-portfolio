import type { Metadata } from "next";
import AboutPageClient from "@/components/about/AboutPageClient";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Sahil Jadwani — UI/UX Designer, his journey, design philosophy, education and working methodology.",
};

export default function AboutPage() {
  return <AboutPageClient />;
}
