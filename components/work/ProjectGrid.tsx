"use client";
import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { projects, ProjectCategory } from "@/lib/data/projects";
import type { Project } from "@/lib/data/projects";
import RevealImage from "@/components/ui/RevealImage";
import SpotlightCard from "@/components/ui/SpotlightCard";

const categories: ProjectCategory[] = [
  "All",
  "UI/UX",
  "Web Design",
  "Mobile Apps",
  "SaaS",
  "Dashboard",
  "Branding",
];

export default function ProjectGrid() {
  const [active, setActive] = useState<ProjectCategory>("All");

  const filtered =
    active === "All"
      ? projects
      : projects.filter((p) => p.category.includes(active));

  return (
    <div>
      {/* Animated Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 mb-12 pb-6 border-b border-[#1a1a1a]">
        {categories.map((cat) => {
          const isSelected = active === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              className={`relative px-4 py-2 rounded-full text-xs font-mono tracking-wide transition-colors duration-200 ${
                isSelected ? "text-[#0a0a0a]" : "text-[#888] hover:text-[#f0ede8]"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="work-filter-pill"
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className="absolute inset-0 bg-[#c8ff00] rounded-full"
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          );
        })}
        <span className="ml-auto text-xs font-mono text-[#555]">
          Showing {String(filtered.length).padStart(2, "0")}
        </span>
      </div>

      {/* Equal-Height Project Cards */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: index * 0.06, ease: [0.19, 1, 0.22, 1] }}
      className="h-full"
    >
      <Link href={`/work/${project.slug}`} className="block h-full">
        <SpotlightCard
          cursorLabel="OPEN"
          accentColor={
            project.color === "#7b5ea7"
              ? "rgba(123, 94, 167, 0.16)"
              : "rgba(200, 255, 0, 0.12)"
          }
          className="group h-full bg-[#0d0d0d] border border-[#1a1a1a] hover:border-[#333] rounded-2xl p-6 flex flex-col justify-between transition-colors duration-300"
        >
          <div>
            <div className="relative h-60 mb-6 rounded-xl overflow-hidden border border-[#1a1a1a]">
              <RevealImage
                src={project.coverImage}
                alt={project.title}
                parallax={false}
                className="w-full h-full"
                imgClassName="transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#0a0a0a]/85 backdrop-blur-sm border border-[#222] text-[10px] font-mono text-[#c8ff00]">
                {project.duration}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex flex-wrap gap-1.5">
                {project.category.map((cat) => (
                  <span
                    key={cat}
                    className="text-[11px] font-mono px-2.5 py-0.5 rounded-full border border-[#222] bg-[#111] text-[#888]"
                  >
                    {cat}
                  </span>
                ))}
              </div>
              <span className="text-xs font-mono text-[#555]">
                {project.year} · {project.clientType}
              </span>
            </div>

            <h3 className="font-display font-bold text-2xl text-[#f0ede8] group-hover:text-[#c8ff00] transition-colors duration-300 mb-2">
              {project.title}
            </h3>
            <p className="text-[#888] text-sm font-body leading-relaxed mb-4">
              {project.shortDescription}
            </p>
            <p className="text-[11px] font-mono text-[#555] mb-6">
              Role: <span className="text-[#888]">{project.role}</span>
            </p>
          </div>

          <div className="pt-4 border-t border-[#1a1a1a] flex items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {project.tools.slice(0, 3).map((t) => (
                <span key={t} className="text-[11px] text-[#555] font-mono">
                  {t}
                </span>
              ))}
            </div>
            <span className="inline-flex items-center gap-2 text-xs font-mono text-[#888] group-hover:text-[#c8ff00] transition-colors">
              Case Study
              <span className="group-hover:translate-x-1 transition-transform duration-300">
                →
              </span>
            </span>
          </div>
        </SpotlightCard>
      </Link>
    </motion.div>
  );
}
