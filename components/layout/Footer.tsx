"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Magnetic from "@/components/ui/Magnetic";
import { profile } from "@/lib/data/profile";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const copyEmail = () => {
    navigator.clipboard?.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="bg-[#0a0a0a] border-t border-[#1a1a1a] pt-20 pb-10 overflow-hidden">
      <div className="container-editorial">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#1a1a1a]">
          {/* Brand */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#c8ff00] flex items-center justify-center">
                <span className="font-display font-extrabold text-[#0a0a0a] text-sm">
                  {profile.initials}
                </span>
              </div>
              <div>
                <span className="font-display font-bold text-[#f0ede8] text-lg block leading-none transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(200,255,0,0.22)]">
                  {profile.name}
                </span>
                <span className="text-[11px] font-mono text-[#555]">{profile.title}</span>
              </div>
            </div>
            <p className="text-[#888] text-sm font-body leading-relaxed max-w-sm">
              {profile.tagline}
            </p>
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#111] border border-[#1a1a1a]">
              <span className="w-2 h-2 rounded-full bg-[#c8ff00] animate-pulse" />
              <span className="text-xs font-mono text-[#888]">
                {profile.availabilityLabel}
              </span>
            </div>
          </div>

          {/* Sitemap */}
          <div className="md:col-span-3">
            <h4 className="font-mono text-[11px] text-[#555] tracking-widest uppercase mb-5">
              Index
            </h4>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-3">
              {footerLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-[#888] hover:text-[#c8ff00] transition-colors font-body link-underline"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-4">
            <h4 className="font-mono text-[11px] text-[#555] tracking-widest uppercase mb-5">
              Connect
            </h4>
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <a
                href={`mailto:${profile.email}`}
                className="font-display font-semibold text-base text-[#f0ede8] hover:text-[#c8ff00] transition-colors"
              >
                {profile.email}
              </a>
              <Magnetic strength={0.18}>
                <button
                  type="button"
                  onClick={copyEmail}
                  data-cursor-label="COPY"
                  className="text-[11px] font-mono px-2.5 py-1 rounded-full border border-[#222] text-[#888] hover:border-[#c8ff00] hover:text-[#c8ff00] transition-colors"
                >
                  {copied ? "Copied ✓" : "Copy"}
                </button>
              </Magnetic>
            </div>

            <div className="flex flex-wrap gap-3">
              {profile.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="text-xs text-[#888] border border-[#1a1a1a] bg-[#0d0d0d] px-3.5 py-1.5 rounded-full hover:border-[#c8ff00] hover:text-[#c8ff00] transition-colors font-body"
                >
                  {s.label} ↗
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Oversized Subtle Hover-Glow Signature */}
        <div className="relative py-10 md:py-14 border-b border-[#1a1a1a] select-none overflow-hidden group">
          {/* Light radial glow revealed gently on hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <div className="w-[65%] h-20 rounded-full bg-gradient-to-r from-[#c8ff00]/12 via-[#c8ff00]/18 to-[#7b5ea7]/15 blur-[64px] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          </div>

          <p className="relative z-10 font-display font-bold text-[10.5vw] md:text-[8.2vw] leading-[0.9] tracking-tighter text-center whitespace-nowrap transition-all duration-500 text-[#1a1a1a] group-hover:text-[#f0ede8]/90 group-hover:drop-shadow-[0_0_18px_rgba(200,255,0,0.24)]">
            SAHIL{" "}
            <span className="text-[#242424] group-hover:text-[#c8ff00]/85 transition-colors duration-500">
              JADWANI
            </span>
          </p>
        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs font-mono text-[#555]">
          <p>© {year} {profile.name}. Crafted with intent.</p>
          <p>UI/UX · INTERACTION · SYSTEMS</p>
        </div>
      </div>
    </footer>
  );
}
