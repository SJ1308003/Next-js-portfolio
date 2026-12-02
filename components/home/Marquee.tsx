"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const uxCoreTerms = [
  "UI/UX DESIGN",
  "USER RESEARCH",
  "WIREFRAMING",
  "DESIGN SYSTEMS",
  "INTERACTION DESIGN",
  "PROTOTYPING",
  "USABILITY TESTING",
  "INFORMATION ARCHITECTURE",
];

const uxCraftTerms = [
  "User Flows & Journeys",
  "Visual Hierarchy",
  "Micro-Interactions",
  "Accessibility First",
  "Responsive Grid Systems",
  "Human-Centered Craft",
  "Heuristic Evaluation",
  "Design Thinking",
];

export default function Marquee() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const limeBandRef = useRef<HTMLDivElement>(null);
  const darkBandRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current || !limeBandRef.current || !darkBandRef.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.to(limeBandRef.current, {
        xPercent: -6,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(darkBandRef.current, {
        xPercent: 6,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="UI/UX Design Disciplines"
      className="relative py-16 sm:py-20 md:py-28 overflow-hidden bg-[#0a0a0a] select-none pause-on-hover"
    >
      {/* Subtle Ambient Center Glow */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="w-[460px] h-28 bg-[#c8ff00]/[0.05] blur-[90px]" />
      </div>

      <div className="relative h-32 sm:h-36 flex items-center justify-center">
        {/* Back Crossed Ribbon: Dark Graphite */}
        <div
          ref={darkBandRef}
          className="absolute -left-16 -right-16 py-3 sm:py-3.5 md:py-4 bg-[#111111] border-y border-[#222222] rotate-[4deg] sm:rotate-[3.2deg] z-10 shadow-[0_10px_30px_rgba(0,0,0,0.65)]"
        >
          <div className="flex animate-marquee-reverse whitespace-nowrap">
            {[...uxCraftTerms, ...uxCraftTerms, ...uxCraftTerms].map((term, i) => (
              <span key={i} className="inline-flex items-center gap-4 sm:gap-6 px-4 sm:px-6">
                <span className="font-display font-medium text-xs sm:text-sm md:text-base text-[#f0ede8]/90 tracking-widest uppercase">
                  {term}
                </span>
                <span className="text-[#7b5ea7] text-xs">●</span>
              </span>
            ))}
          </div>
        </div>

        {/* Front Crossed Ribbon: Electric Lime */}
        <div
          ref={limeBandRef}
          className="absolute -left-16 -right-16 py-3 sm:py-3.5 md:py-4 bg-[#c8ff00] text-[#0a0a0a] -rotate-[4deg] sm:-rotate-[3.2deg] z-20 shadow-[0_14px_45px_rgba(0,0,0,0.75)]"
        >
          <div className="flex animate-marquee whitespace-nowrap">
            {[...uxCoreTerms, ...uxCoreTerms, ...uxCoreTerms].map((term, i) => (
              <span key={i} className="inline-flex items-center gap-4 sm:gap-6 px-4 sm:px-6">
                <span className="font-display font-extrabold text-xs sm:text-sm md:text-base tracking-widest uppercase text-[#0a0a0a]">
                  {term}
                </span>
                <span className="text-[#0a0a0a] text-sm">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
