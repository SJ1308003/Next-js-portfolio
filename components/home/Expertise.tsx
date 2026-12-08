"use client";
import React from "react";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { expertise } from "@/lib/data/skills";
import SpotlightCard from "@/components/ui/SpotlightCard";

const iconMap: Record<string, React.ReactElement> = {
  Layers: (
    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path d="M12 2L2 7l10 5 10-5-10-5z" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
    </svg>
  ),
  Package: (
    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path d="m7.5 4.27 9 5.15M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
      <path d="m3.3 7 8.7 5 8.7-5M12 22V12" />
    </svg>
  ),
  Zap: (
    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  ),
  Grid: (
    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
    </svg>
  ),
  Globe: (
    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  ),
  Code: (
    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
};

export default function Expertise() {
  return (
    <section className="py-24 md:py-36">
      <div className="container-editorial">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16">
          <div>
            <motion.p
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              className="text-[#c8ff00] font-mono text-xs tracking-widest uppercase mb-3"
            >
              03 / Disciplines
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
              className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-[#f0ede8] leading-[1.02] tracking-tight"
            >
              Core{" "}
              <span className="text-gradient-lime">
                Capabilities
              </span>
            </motion.h2>
          </div>
          <p className="text-sm text-[#888] font-body max-w-sm">
            2.5+ years designing web, mobile, SaaS, and dashboard products from user research through developer handoff and design QA.
          </p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {expertise.map((item, i) => (
            <motion.div key={item.title} variants={staggerItem}>
              <SpotlightCard
                accentColor={
                  i % 2 === 0
                    ? "rgba(200, 255, 0, 0.14)"
                    : "rgba(123, 94, 167, 0.16)"
                }
                className="group h-full bg-[#0d0d0d] border border-[#1a1a1a] hover:border-[#333] rounded-2xl p-8 transition-colors duration-300"
              >
                <div className="flex items-start justify-between mb-8">
                  <div className="w-11 h-11 rounded-xl bg-[#111] border border-[#222] flex items-center justify-center text-[#c8ff00] group-hover:border-[#c8ff00]/50 transition-colors">
                    {iconMap[item.icon]}
                  </div>
                  <span className="font-mono text-xs text-[#444]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl text-[#f0ede8] mb-3 group-hover:text-[#c8ff00] transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-[#888] text-sm font-body leading-relaxed">
                  {item.description}
                </p>
              </SpotlightCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
