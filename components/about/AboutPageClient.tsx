"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem, fadeInUp } from "@/lib/animations";
import { skillCategories, tools } from "@/lib/data/skills";
import { profile } from "@/lib/data/profile";
import RevealImage from "@/components/ui/RevealImage";
import SplitText from "@/components/ui/SplitText";

export default function AboutPageClient() {
  const [activeCat, setActiveCat] = useState(0);

  return (
    <div className="pt-24 md:pt-28 bg-[#0a0a0a]">
      {/* ─── Hero ─── */}
      <section className="relative py-12 md:py-20 overflow-hidden">
        <div className="container-editorial relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7">
              <motion.p
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-[#c8ff00] font-mono text-xs tracking-widest uppercase mb-4"
              >
                About Me
              </motion.p>
              <h1 className="font-display font-bold text-5xl sm:text-6xl md:text-7xl text-[#f0ede8] leading-[0.96] tracking-tight mb-8">
                <SplitText text="Crafting Digital" />
                <br />
                Experiences{" "}
                <span className="text-gradient-lime">
                  with Soul.
                </span>
              </h1>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="space-y-4 text-[#888] font-body text-base md:text-lg leading-relaxed max-w-2xl"
              >
                {profile.aboutIntro.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </motion.div>
            </div>

            {/* Editorial Studio Portrait & Fast Facts */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="lg:col-span-5 space-y-4"
            >
              <div className="relative h-96 sm:h-[430px] rounded-2xl overflow-hidden border border-[#1a1a1a] bg-[#111]">
                <RevealImage
                  src={profile.portraitImage}
                  alt={profile.portraitAlt}
                  priority
                  className="w-full h-full"
                  imgClassName="object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-0 left-0 right-0 p-6 flex items-end justify-between">
                  <div>
                    <p className="font-display font-bold text-[#f0ede8] text-xl">
                      {profile.name}
                    </p>
                    <p className="text-[#c8ff00] text-xs font-mono mt-0.5">
                      {profile.title} · {profile.location}
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#c8ff00] flex items-center justify-center">
                    <span className="font-display font-black text-[#0a0a0a] text-xs">
                      {profile.initials}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Location", value: profile.location },
                  { label: "Availability", value: profile.availabilityShort },
                  { label: "Experience", value: profile.yearsExperience },
                  { label: "Credential", value: profile.credentialBadge },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="bg-[#0d0d0d] border border-[#1a1a1a] rounded-xl p-4"
                  >
                    <p className="text-[11px] text-[#555] font-mono uppercase tracking-widest mb-1">
                      {item.label}
                    </p>
                    <p className="text-sm text-[#f0ede8] font-display font-semibold">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── My Journey ─── */}
      <section className="py-20 md:py-28 bg-[#0d0d0d] border-y border-[#1a1a1a]">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4">
              <p className="text-[#c8ff00] font-mono text-xs tracking-widest uppercase mb-3">
                My Journey
              </p>
              <h2 className="font-display font-bold text-3xl md:text-5xl text-[#f0ede8] leading-tight tracking-tight">
                How I Got{" "}
                <span className="text-gradient-lime">
                  Here.
                </span>
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-5 text-[#888] font-body text-base md:text-lg leading-relaxed">
              {profile.journeyParagraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Interactive Skills Explorer ─── */}
      <section className="py-20 md:py-28">
        <div className="container-editorial">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-[#c8ff00] font-mono text-xs tracking-widest uppercase mb-3">
                Skills &amp; Toolkit
              </p>
              <h2 className="font-display font-bold text-4xl md:text-5xl text-[#f0ede8] tracking-tight">
                Capabilities{" "}
                <span className="text-gradient-lime">
                  Matrix
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {skillCategories.map((cat, idx) => (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => setActiveCat(idx)}
                  className={`px-4 py-2 rounded-full text-xs font-mono transition-colors ${
                    activeCat === idx
                      ? "bg-[#c8ff00] text-[#0a0a0a] font-medium"
                      : "bg-[#111] border border-[#222] text-[#888] hover:text-[#f0ede8]"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-14">
            {skillCategories[activeCat].skills.map((skill) => (
              <div
                key={skill.name}
                className="bg-[#0d0d0d] border border-[#1a1a1a] rounded-xl p-5 flex items-center justify-between gap-6"
              >
                <span className="font-display font-semibold text-base text-[#f0ede8]">
                  {skill.name}
                </span>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((dot) => (
                    <span
                      key={dot}
                      className={`w-5 h-1.5 rounded-full transition-colors ${
                        dot <= skill.level ? "bg-[#c8ff00]" : "bg-[#222]"
                      }`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-[#1a1a1a]">
            <p className="text-xs font-mono text-[#555] uppercase tracking-widest mb-5">
              Daily Tools
            </p>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.15 }}
              className="flex flex-wrap gap-2.5"
            >
              {tools.map((tool) => (
                <motion.span
                  key={tool.name}
                  variants={staggerItem}
                  className={`text-xs font-mono px-4 py-2 rounded-full border transition-colors ${
                    tool.proficiency === "Expert"
                      ? "border-[#333] bg-[#111] text-[#f0ede8]"
                      : "border-[#1a1a1a] bg-[#0d0d0d] text-[#888]"
                  }`}
                >
                  {tool.name}
                  {tool.proficiency === "Expert" && (
                    <span className="ml-1.5 text-[#c8ff00]">★</span>
                  )}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── Education & Interests ─── */}
      <section className="py-20 md:py-28 bg-[#0d0d0d] border-t border-[#1a1a1a]">
        <div className="container-editorial grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-[#c8ff00] font-mono text-xs tracking-widest uppercase">
              Education &amp; Credentials
            </p>
            {profile.education.map((item, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.2 }}
                className="bg-[#111] border border-[#1a1a1a] rounded-2xl p-6 md:p-8 flex flex-col sm:flex-row gap-4 sm:gap-8"
              >
                <span className="text-xs font-mono text-[#555] sm:w-16 flex-shrink-0 pt-1">
                  {item.year}
                </span>
                <div>
                  <p className="text-[#c8ff00] text-xs font-mono uppercase tracking-widest mb-1">
                    {item.institution}
                  </p>
                  <h3 className="font-display font-bold text-lg text-[#f0ede8] mb-2">
                    {item.credential}
                  </h3>
                  <p className="text-sm text-[#888] font-body leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="lg:col-span-5">
            <p className="text-[#c8ff00] font-mono text-xs tracking-widest uppercase mb-6">
              Beyond the Screen
            </p>
            <div className="bg-[#111] border border-[#1a1a1a] rounded-2xl p-6 md:p-8">
              <div className="flex flex-wrap gap-2.5">
                {profile.interests.map((interest) => (
                  <span
                    key={interest}
                    className="text-xs font-body text-[#888] bg-[#0a0a0a] border border-[#1a1a1a] px-4 py-2 rounded-full hover:border-[#c8ff00] hover:text-[#c8ff00] transition-colors"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
