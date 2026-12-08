import type { Metadata } from "next";
import ProjectGrid from "@/components/work/ProjectGrid";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected UI/UX and digital experience design projects by Sahil Jadwani — spanning SaaS, mobile apps, dashboards, web design and branding.",
};

export default function WorkPage() {
  return (
    <div className="pt-28 md:pt-32 pb-24">
      <div className="container-editorial">
        <div className="mb-14 md:mb-16 max-w-3xl">
          <p className="text-[#c8ff00] font-mono text-xs tracking-widest uppercase mb-4">
            Portfolio Archive
          </p>
          <h1 className="font-display font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-[#f0ede8] leading-[0.95] tracking-tight mb-6">
            Selected{" "}
            <span className="text-gradient-lime">
              Work.
            </span>
          </h1>
          <p className="text-[#888] text-base md:text-lg font-body leading-relaxed">
            A curated collection of product systems, mobile companions, interactive
            dashboards, and editorial brand experiences—each documented end to end.
          </p>
        </div>

        <ProjectGrid />
      </div>
    </div>
  );
}
