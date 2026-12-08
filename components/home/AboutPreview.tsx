"use client";
import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Magnetic from "@/components/ui/Magnetic";
import RevealImage from "@/components/ui/RevealImage";
import SplitText from "@/components/ui/SplitText";
import { profile } from "@/lib/data/profile";

const methodologySteps = [
  {
    step: "01",
    name: "Discover",
    summary: "Map user pain points, product constraints, and real behavior before opening Figma.",
    deliverable: "UX Audits & Journey Maps",
  },
  {
    step: "02",
    name: "Architect",
    summary: "Shape calm information hierarchies and task flows that strip away cognitive friction.",
    deliverable: "IA Trees & Wireframes",
  },
  {
    step: "03",
    name: "Craft",
    summary: "Establish expressive typography, semantic tokens, and responsive visual systems.",
    deliverable: "Design Systems & Hi-Fi UI",
  },
  {
    step: "04",
    name: "Animate",
    summary: "Prototype tactile transitions and micro-interactions that guide attention naturally.",
    deliverable: "Interactive Motion Specs",
  },
];

export default function AboutPreview() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="py-24 md:py-36 bg-[#0d0d0d] border-y border-[#1a1a1a]">
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-[#c8ff00] font-mono text-xs tracking-widest uppercase">
              02 / About &amp; Approach
            </p>

            <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-[#f0ede8] leading-[1.02] tracking-tight">
              <SplitText text="Designing with" />{" "}
              <span className="text-gradient-lime">
                Intentionality.
              </span>
            </h2>

            <p className="text-[#888] font-body leading-relaxed text-base md:text-lg">
              {profile.aboutIntro[0]}
            </p>

            {/* Interactive 4-Step Methodology Switcher */}
            <div className="pt-2">
              <p className="text-[11px] font-mono text-[#555] uppercase tracking-widest mb-3">
                Design Methodology — Select a Stage
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-4">
                {methodologySteps.map((s, idx) => (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`py-2.5 px-3 rounded-xl border text-left transition-all duration-300 ${
                      activeStep === idx
                        ? "bg-[#c8ff00] text-[#0a0a0a] border-[#c8ff00]"
                        : "bg-[#111] text-[#888] border-[#1a1a1a] hover:border-[#333] hover:text-[#f0ede8]"
                    }`}
                  >
                    <span className="block text-[10px] font-mono opacity-75">{s.step}</span>
                    <span className="block font-display font-bold text-xs sm:text-sm">
                      {s.name}
                    </span>
                  </button>
                ))}
              </div>

              <div className="rounded-xl bg-[#111] border border-[#1a1a1a] p-5 min-h-[112px] flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="text-sm text-[#f0ede8] font-body leading-relaxed mb-2">
                      {methodologySteps[activeStep].summary}
                    </p>
                    <span className="text-[11px] font-mono text-[#c8ff00]">
                      Deliverable: {methodologySteps[activeStep].deliverable}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="pt-2">
              <Magnetic strength={0.2}>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-[#f0ede8] border border-[#333] px-6 py-3.5 rounded-full hover:border-[#c8ff00] hover:text-[#c8ff00] transition-colors duration-300"
                >
                  Read Full Story →
                </Link>
              </Magnetic>
            </div>
          </div>

          {/* Right Column: Editorial Portrait & Stats Card */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-[#111] border border-[#1a1a1a] p-6 md:p-8 space-y-6">
              <div className="relative h-72 sm:h-80 rounded-xl overflow-hidden border border-[#1a1a1a]">
                <RevealImage
                  src={profile.portraitImage}
                  alt={profile.portraitAlt}
                  className="w-full h-full"
                  imgClassName="object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/85 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <div>
                    <h3 className="font-display font-bold text-xl text-[#f0ede8]">
                      {profile.name}
                    </h3>
                    <p className="text-xs font-mono text-[#c8ff00]">{profile.title}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono bg-[#c8ff00] text-[#0a0a0a] font-medium px-3 py-1 rounded-full">
                    Open ✦
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 border-y border-[#1a1a1a] py-5">
                {[
                  { number: "2.5+", label: "Years Exp." },
                  { number: "40+", label: "Projects" },
                  { number: "Google", label: "UX Certified" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display font-extrabold text-2xl md:text-3xl text-[#c8ff00]">
                      {stat.number}
                    </p>
                    <p className="text-xs text-[#888] font-body mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {["Figma", "Figma AI", "UX Pilot", "Adobe XD", "HTML / CSS", "Design Systems"].map(
                  (t) => (
                    <span
                      key={t}
                      className="text-xs text-[#888] border border-[#222] bg-[#0d0d0d] px-3 py-1 rounded-full font-body hover:border-[#c8ff00] hover:text-[#c8ff00] transition-colors"
                    >
                      {t}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
