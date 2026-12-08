import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import Marquee from "@/components/home/Marquee";
import SelectedWork from "@/components/home/SelectedWork";
import AboutPreview from "@/components/home/AboutPreview";
import Expertise from "@/components/home/Expertise";
import ExperienceTimeline from "@/components/home/ExperienceTimeline";
import ContactCTA from "@/components/home/ContactCTA";

export const metadata: Metadata = {
  title: "Sahil Jadwani — UI/UX & Digital Experience Designer",
  description:
    "I transform complex ideas into intuitive, meaningful and visually compelling digital experiences. UI/UX Designer based in India.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <SelectedWork />
      <AboutPreview />
      <Expertise />
      <ExperienceTimeline />
      <ContactCTA />
    </>
  );
}
