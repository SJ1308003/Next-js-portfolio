"use client";
import { useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { getFeaturedProjects } from "@/lib/data/projects";
import RevealImage from "@/components/ui/RevealImage";
import SplitText from "@/components/ui/SplitText";
import SpotlightCard from "@/components/ui/SpotlightCard";
import Magnetic from "@/components/ui/Magnetic";

gsap.registerPlugin(ScrollTrigger);

const featuredProjects = getFeaturedProjects();

export default function SelectedWork() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!wrapperRef.current || !trackRef.current) return;
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const track = trackRef.current!;
          const getScrollDistance = () =>
            Math.max(0, track.scrollWidth - track.parentElement!.clientWidth);

          gsap.to(track, {
            x: () => -getScrollDistance(),
            ease: "none",
            scrollTrigger: {
              trigger: wrapperRef.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 1,
              invalidateOnRefresh: true,
            },
          });
        }
      );

      return () => mm.revert();
    },
    { scope: wrapperRef }
  );

  return (
    <section className="relative">
      {/* Desktop Sticky GSAP Horizontal Showcase */}
      <div
        ref={wrapperRef}
        className="hidden lg:block relative h-[320vh]"
      >
        <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden py-16">
          <div className="container-editorial flex items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[#c8ff00] font-mono text-xs tracking-widest uppercase mb-3">
                01 / Selected Work
              </p>
              <h2 className="font-display font-bold text-5xl xl:text-6xl text-[#f0ede8] leading-[1.02] tracking-tight">
                <SplitText text="Crafted" />{" "}
                <span className="text-gradient-lime">
                  Case Studies
                </span>
              </h2>
            </div>

            <div className="flex items-center gap-6">
              <span className="text-xs font-mono text-[#555] uppercase tracking-widest">
                Scroll to glide horizontally →
              </span>
              <Magnetic strength={0.2}>
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#888] border border-[#222] px-5 py-3 rounded-full hover:border-[#c8ff00] hover:text-[#c8ff00] transition-colors"
                >
                  All 06 Projects →
                </Link>
              </Magnetic>
            </div>
          </div>

          <div className="container-editorial overflow-visible">
            <div ref={trackRef} className="flex gap-6 w-max will-change-transform">
              {featuredProjects.map((project, i) => (
                <Link
                  key={project.id}
                  href={`/work/${project.slug}`}
                  className="block w-[560px] xl:w-[640px] flex-shrink-0"
                >
                  <SpotlightCard
                    cursorLabel="CASE STUDY"
                    accentColor={
                      project.color === "#7b5ea7"
                        ? "rgba(123, 94, 167, 0.18)"
                        : "rgba(200, 255, 0, 0.14)"
                    }
                    className="group h-full rounded-2xl border border-[#1a1a1a] bg-[#0d0d0d] hover:border-[#333] p-6 transition-colors duration-300"
                  >
                    <div className="h-[290px] xl:h-[320px] rounded-xl overflow-hidden mb-6 border border-[#1a1a1a]">
                      <RevealImage
                        src={project.coverImage}
                        alt={project.title}
                        parallax={false}
                        className="w-full h-full"
                        imgClassName="transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>

                    <div className="flex items-center justify-between gap-4 mb-3">
                      <div className="flex flex-wrap gap-1.5">
                        {project.category.map((cat) => (
                          <span
                            key={cat}
                            className="text-[11px] font-mono text-[#888] border border-[#222] bg-[#111] px-2.5 py-0.5 rounded-full"
                          >
                            {cat}
                          </span>
                        ))}
                      </div>
                      <span className="text-xs font-mono text-[#555]">
                        0{i + 1} · {project.year}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-2xl xl:text-3xl text-[#f0ede8] group-hover:text-[#c8ff00] transition-colors mb-2">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[#888] font-body leading-relaxed line-clamp-2">
                      {project.shortDescription}
                    </p>
                  </SpotlightCard>
                </Link>
              ))}

              {/* End Archive Card */}
              <Link
                href="/work"
                className="w-[340px] flex-shrink-0 rounded-2xl border border-dashed border-[#222] bg-[#0d0d0d] hover:border-[#c8ff00] transition-colors p-8 flex flex-col justify-between group"
              >
                <span className="text-xs font-mono text-[#c8ff00] uppercase tracking-widest">
                  Full Archive
                </span>
                <div>
                  <p className="font-display font-extrabold text-4xl text-[#f0ede8] group-hover:text-[#c8ff00] transition-colors mb-3">
                    Explore All 06 Projects
                  </p>
                  <p className="text-sm text-[#888] font-body">
                    Dive into dashboards, mobile apps, luxury e-commerce, and brand systems.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-xs font-mono text-[#f0ede8] group-hover:text-[#c8ff00]">
                  View Archive →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Tablet / Mobile Vertical Stack (Top 3 + View All CTA) */}
      <div className="lg:hidden py-20 sm:py-24 container-editorial">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-[#c8ff00] font-mono text-xs tracking-widest uppercase mb-3">
              01 / Selected Work
            </p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-[#f0ede8] leading-[1.02] tracking-tight">
              Crafted{" "}
              <span className="text-gradient-lime">
                Case Studies
              </span>
            </h2>
          </div>
          <Link
            href="/work"
            className="text-xs font-mono uppercase tracking-widest text-[#c8ff00]"
          >
            View All 06 Projects →
          </Link>
        </div>

        <div className="space-y-5">
          {featuredProjects.slice(0, 3).map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.55, delay: i * 0.06, ease: [0.19, 1, 0.22, 1] }}
            >
              <Link href={`/work/${project.slug}`} className="block">
                <div className="group rounded-2xl border border-[#1a1a1a] bg-[#0d0d0d] hover:border-[#333] p-4 sm:p-5 space-y-4 transition-colors">
                  <div className="h-48 sm:h-56 rounded-xl overflow-hidden border border-[#1a1a1a]">
                    <RevealImage
                      src={project.coverImage}
                      alt={project.title}
                      parallax={false}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#555]">
                    <span className="truncate">{project.category.slice(0, 2).join(" · ")}</span>
                    <span className="flex-shrink-0 text-[#c8ff00]">0{i + 1}</span>
                  </div>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-[#f0ede8] group-hover:text-[#c8ff00] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#888] font-body leading-relaxed">
                    {project.shortDescription}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="/work"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#c8ff00] text-[#0a0a0a] font-display font-bold px-7 py-4 rounded-full text-xs uppercase tracking-widest hover:bg-[#f0ede8] transition-colors"
          >
            View All 06 Projects →
          </Link>
        </div>
      </div>
    </section>
  );
}
