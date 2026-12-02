"use client";
import { motion } from "framer-motion";
import type { Project } from "@/lib/data/projects";

export default function ProjectVisualPreview({
  type,
  compact = false,
}: {
  type: Project["previewType"];
  compact?: boolean;
}) {
  if (type === "fintrack") {
    return (
      <div className="w-full h-full bg-[#0a0a0a] border border-[#222] rounded-xl p-4 flex flex-col justify-between overflow-hidden select-none">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] font-mono text-[#555] uppercase">Safe to Spend</p>
            <p className={`font-display font-bold text-[#f0ede8] ${compact ? "text-lg" : "text-2xl"}`}>
              ₹42,850
            </p>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#c8ff00]/15 text-[#c8ff00] border border-[#c8ff00]/30">
            +14.2%
          </span>
        </div>
        {/* Animated cashflow bars */}
        <div className="flex items-end gap-1.5 h-16 mt-3">
          {[38, 52, 44, 68, 58, 86, 72, 95, 64, 88].map((h, idx) => (
            <motion.div
              key={idx}
              initial={{ height: "20%" }}
              whileInView={{ height: `${h}%` }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.04 }}
              className="flex-1 rounded-t-sm"
              style={{
                background: idx === 7 ? "#c8ff00" : idx % 3 === 0 ? "#7b5ea7" : "#222222",
              }}
            />
          ))}
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-[#1a1a1a] text-[10px] font-mono text-[#555]">
          <span>CASHFLOW OS</span>
          <span className="text-[#c8ff00]">LIVE SYNC</span>
        </div>
      </div>
    );
  }

  if (type === "healpath") {
    return (
      <div className="w-full h-full bg-[#0a0a0a] border border-[#222] rounded-xl p-4 flex flex-col items-center justify-between overflow-hidden relative select-none">
        <div className="w-full flex items-center justify-between text-[10px] font-mono text-[#555]">
          <span>EVENING RESET</span>
          <span className="text-[#7b5ea7]">02:00 MIN</span>
        </div>
        <div className="relative flex items-center justify-center my-2">
          <motion.div
            animate={{ scale: [1, 1.18, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="w-20 h-20 rounded-full bg-[#7b5ea7]/20 border border-[#7b5ea7]/50 flex items-center justify-center"
          >
            <motion.div
              animate={{ scale: [1, 0.82, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="w-10 h-10 rounded-full bg-[#7b5ea7]/60 flex items-center justify-center"
            >
              <span className="w-2 h-2 rounded-full bg-[#f0ede8]" />
            </motion.div>
          </motion.div>
        </div>
        <div className="w-full flex items-center justify-between text-[10px] font-mono text-[#888]">
          <span className="font-display font-medium text-sm text-[#f0ede8]">Inhale slowly</span>
          <span className="px-2 py-0.5 rounded-full border border-[#222] text-[#555]">Calm</span>
        </div>
      </div>
    );
  }

  if (type === "orbit") {
    return (
      <div className="w-full h-full bg-[#0a0a0a] border border-[#222] rounded-xl p-4 flex flex-col justify-between overflow-hidden select-none">
        <div className="flex items-center justify-between text-[10px] font-mono text-[#555]">
          <span>TOKEN MATRIX v2.4</span>
          <span className="text-[#c8ff00]">AA PASS</span>
        </div>
        <div className="grid grid-cols-3 gap-2 my-2">
          {[
            { name: "bg/base", hex: "#0a0a0a" },
            { name: "accent/lime", hex: "#c8ff00" },
            { name: "accent/iris", hex: "#7b5ea7" },
          ].map((tok) => (
            <div key={tok.name} className="bg-[#111] border border-[#222] rounded-lg p-2">
              <div
                className="w-full h-6 rounded mb-1.5 border border-[#222]"
                style={{ background: tok.hex }}
              />
              <p className="text-[9px] font-mono text-[#888] truncate">{tok.name}</p>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-full bg-[#c8ff00] text-[#0a0a0a] text-[10px] font-display font-bold">
            Primary
          </span>
          <span className="px-2.5 py-1 rounded-full border border-[#333] text-[#f0ede8] text-[10px] font-body">
            Secondary
          </span>
          <span className="ml-auto text-[10px] font-mono text-[#555]">64 Comps</span>
        </div>
      </div>
    );
  }

  if (type === "nova") {
    return (
      <div className="w-full h-full bg-[#0a0a0a] border border-[#222] rounded-xl p-4 flex flex-col justify-between overflow-hidden select-none">
        <div className="flex items-center justify-between text-[10px] font-mono text-[#555]">
          <span>LOOKBOOK / AW24</span>
          <span>01 — 12</span>
        </div>
        <div className="grid grid-cols-2 gap-3 items-center my-1">
          <div className="h-20 rounded-lg bg-gradient-to-br from-[#1a1a1a] to-[#111] border border-[#222] flex items-center justify-center">
            <span className="font-display font-bold tracking-wider uppercase text-lg text-[#f0ede8]/80">Atelier</span>
          </div>
          <div className="space-y-1.5">
            <p className="font-display font-semibold text-base text-[#f0ede8] leading-tight">
              Draped Wool Coat
            </p>
            <p className="text-[10px] font-mono text-[#888]">SIZE: S / M / L</p>
            <span className="inline-block text-[10px] font-mono px-2 py-0.5 border border-[#333] text-[#c8ff00]">
              + QUICK BAG
            </span>
          </div>
        </div>
        <div className="h-px w-full bg-[#1a1a1a]" />
      </div>
    );
  }

  if (type === "pulse") {
    return (
      <div className="w-full h-full bg-[#0a0a0a] border border-[#222] rounded-xl p-4 flex flex-col justify-between overflow-hidden select-none">
        <div className="flex items-center justify-between text-[10px] font-mono">
          <span className="text-[#555]">ATTRIBUTION STREAM</span>
          <span className="flex items-center gap-1 text-[#c8ff00]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c8ff00] animate-pulse" />
            REALTIME
          </span>
        </div>
        <svg viewBox="0 0 200 60" className="w-full h-16 my-1">
          <path
            d="M0 48 Q 30 42, 55 30 T 110 34 T 160 14 T 200 18"
            fill="none"
            stroke="#c8ff00"
            strokeWidth="2"
          />
          <path
            d="M0 52 Q 40 50, 70 40 T 130 44 T 200 28"
            fill="none"
            stroke="#7b5ea7"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
        </svg>
        <div className="flex justify-between text-[10px] font-mono text-[#888] border-t border-[#1a1a1a] pt-2">
          <span>ORGANIC</span>
          <span>PAID</span>
          <span className="text-[#c8ff00]">COHORT B</span>
        </div>
      </div>
    );
  }

  // verde
  return (
    <div className="w-full h-full bg-[#0a0a0a] border border-[#222] rounded-xl p-4 flex flex-col justify-between overflow-hidden select-none">
      <div className="flex items-center justify-between text-[10px] font-mono text-[#555]">
        <span>BATCH #048</span>
        <span className="text-[#c8ff00]">100% TRACEABLE</span>
      </div>
      <div className="border border-[#222] rounded-lg p-3 bg-[#111] flex items-center justify-between">
        <div>
          <p className="font-display font-extrabold text-xl text-[#f0ede8] tracking-tight">VERDE.</p>
          <p className="text-[10px] font-mono text-[#888]">ORIGIN: WESTERN GHATS</p>
        </div>
        <div className="w-9 h-9 rounded-full border border-[#c8ff00]/50 flex items-center justify-center text-[10px] font-mono text-[#c8ff00]">
          ECO
        </div>
      </div>
      <div className="flex gap-2 text-[9px] font-mono text-[#555]">
        <span className="px-2 py-0.5 rounded bg-[#111] border border-[#1a1a1a]">GRID 12</span>
        <span className="px-2 py-0.5 rounded bg-[#111] border border-[#1a1a1a]">PACKAGING</span>
      </div>
    </div>
  );
}
