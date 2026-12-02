"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { drawerVariants, staggerItem, staggerContainer } from "@/lib/animations";
import Magnetic from "@/components/ui/Magnetic";
import { profile } from "@/lib/data/profile";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [istTime, setIstTime] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
      setIstTime(formatted);
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      {/* Left Floating Brand Logo */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
        className="fixed top-5 md:top-6 left-6 md:left-10 z-[60]"
      >
        <Magnetic strength={0.2}>
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="group inline-flex items-center gap-3 rounded-full bg-[#111111]/85 backdrop-blur-md border border-[#1a1a1a] hover:border-[#c8ff00] p-1.5 sm:pr-4 transition-colors shadow-[0_10px_35px_rgba(0,0,0,0.45)]"
          >
            <div className="w-8 h-8 rounded-full bg-[#c8ff00] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
              <span className="font-display font-bold text-[#0a0a0a] text-xs tracking-tight leading-none">
                {profile.initials}
              </span>
            </div>
            <div className="hidden sm:flex flex-col leading-none">
              <span className="font-display font-bold text-xs tracking-tight text-[#f0ede8]">
                {profile.name}
              </span>
              <span className="text-[10px] font-mono text-[#888] mt-0.5">
                UI/UX Designer
              </span>
            </div>
          </Link>
        </Magnetic>
      </motion.div>

      {/* Right Floating Time Clock + Menu Div Only */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
        className="fixed top-5 md:top-6 right-6 md:right-10 z-[60] flex items-center gap-2.5 md:gap-3"
      >
        {/* Live IST Time Clock Pill */}
        <div className="flex items-center gap-2 text-[11px] font-mono text-[#888] bg-[#111111]/90 backdrop-blur-md border border-[#1a1a1a] px-3.5 py-2.5 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.45)]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#c8ff00] animate-pulse" />
          <span className="tabular-nums">
            <span className="hidden sm:inline">IN · </span>
            {istTime || "--:--"} IST
          </span>
        </div>

        {/* Menu Div Trigger */}
        <Magnetic strength={0.2}>
          <div
            role="button"
            tabIndex={0}
            onClick={() => setIsOpen((prev) => !prev)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setIsOpen((prev) => !prev);
              }
            }}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            data-cursor-label={isOpen ? "CLOSE" : "MENU"}
            className={`group flex items-center gap-3 px-4 py-2.5 rounded-full border backdrop-blur-md transition-all duration-300 shadow-[0_10px_35px_rgba(0,0,0,0.55)] ${
              isOpen
                ? "bg-[#c8ff00] border-[#c8ff00] text-[#0a0a0a]"
                : "bg-[#111111]/90 border-[#222] text-[#f0ede8] hover:border-[#c8ff00]"
            }`}
          >
            <span className="font-mono text-xs tracking-widest uppercase font-medium">
              {isOpen ? "Close" : "Menu"}
            </span>

            <span className="flex flex-col items-center justify-center gap-[5px] w-4 h-4">
              <motion.span
                animate={isOpen ? { rotate: 45, y: 3.25 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.25 }}
                className={`block w-4 h-[1.5px] origin-center transition-colors ${
                  isOpen
                    ? "bg-[#0a0a0a]"
                    : "bg-[#f0ede8] group-hover:bg-[#c8ff00]"
                }`}
              />
              <motion.span
                animate={isOpen ? { rotate: -45, y: -3.25 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.25 }}
                className={`block w-4 h-[1.5px] origin-center transition-colors ${
                  isOpen
                    ? "bg-[#0a0a0a]"
                    : "bg-[#f0ede8] group-hover:bg-[#c8ff00]"
                }`}
              />
            </span>
          </div>
        </Magnetic>
      </motion.div>

      {/* Full-Screen Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={drawerVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed inset-0 z-50 bg-[#0a0a0a] flex flex-col justify-between pt-24 pb-10 overflow-y-auto"
          >
            <div className="absolute inset-0 opacity-5 pointer-events-none">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full bg-[#c8ff00] blur-[200px]" />
            </div>

            <div className="container-editorial relative z-10 flex-1 flex flex-col justify-center py-6">
              {/* Primary Routes */}
              <motion.ul
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="w-full max-w-4xl divide-y divide-[#1a1a1a]"
              >
                {navLinks.map((link, i) => {
                  const active =
                    pathname === link.href ||
                    (link.href === "/work" && pathname.startsWith("/work/"));
                  return (
                    <motion.li key={link.href} variants={staggerItem}>
                      <Link
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className={`group flex items-center justify-between py-4 md:py-5 ${
                          active ? "text-[#c8ff00]" : "text-[#f0ede8]"
                        }`}
                      >
                        <div className="flex items-baseline gap-4 md:gap-6">
                          <span className="text-xs text-[#555] font-mono">
                            0{i + 1}
                          </span>
                          <span className="font-display font-bold text-3xl sm:text-5xl md:text-6xl tracking-tight leading-none group-hover:text-[#c8ff00] group-hover:translate-x-2 transition-all duration-300">
                            {link.label}
                          </span>
                        </div>
                        <span className="text-[#c8ff00] text-2xl opacity-0 -translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                          →
                        </span>
                      </Link>
                    </motion.li>
                  );
                })}
              </motion.ul>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="container-editorial relative z-10 pt-8 border-t border-[#1a1a1a] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <p className="text-[#555] text-xs font-mono uppercase tracking-widest">
                {profile.name} · Based in {profile.location} — {profile.availabilityShort}
              </p>
              <div className="flex gap-6">
                {profile.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    className="text-xs text-[#888] hover:text-[#c8ff00] transition-colors font-body link-underline"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
