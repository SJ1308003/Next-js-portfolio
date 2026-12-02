"use client";
import { motion } from "framer-motion";

interface VerticalBeam {
  leftPx: number;
  direction: "down" | "up";
  color: "lime" | "violet";
  duration: number;
  delay: number;
}

interface HorizontalBeam {
  topPx: number;
  direction: "right" | "left";
  color: "lime" | "violet";
  duration: number;
  delay: number;
}

// Locked strictly to 64px grid lines so glowing beams travel directly along box edges
const verticalBeams: VerticalBeam[] = [
  { leftPx: 64, direction: "up", color: "violet", duration: 5.6, delay: 0.3 },
  { leftPx: 128, direction: "down", color: "lime", duration: 5.2, delay: 0 },
  { leftPx: 256, direction: "down", color: "lime", duration: 6.0, delay: 1.4 },
  { leftPx: 320, direction: "up", color: "violet", duration: 6.4, delay: 1.1 },
  { leftPx: 512, direction: "down", color: "lime", duration: 4.8, delay: 2.0 },
  { leftPx: 704, direction: "up", color: "lime", duration: 5.8, delay: 0.6 },
  { leftPx: 896, direction: "down", color: "violet", duration: 6.2, delay: 1.6 },
  { leftPx: 1088, direction: "up", color: "lime", duration: 5.0, delay: 0.9 },
  { leftPx: 1280, direction: "down", color: "violet", duration: 6.6, delay: 2.4 },
];

const horizontalBeams: HorizontalBeam[] = [
  { topPx: 128, direction: "right", color: "lime", duration: 7.2, delay: 0.4 },
  { topPx: 256, direction: "left", color: "violet", duration: 8.0, delay: 1.8 },
  { topPx: 448, direction: "right", color: "lime", duration: 6.8, delay: 1.2 },
  { topPx: 640, direction: "left", color: "lime", duration: 7.6, delay: 2.6 },
];

export default function AnimatedGridBeams() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Base 64px architectural grid */}
      <div className="absolute inset-0 bg-grid-editorial" />

      {/* Vertical Glowing Beams (Up & Down along exact 64px vertical lines) */}
      {verticalBeams.map((beam, i) => {
        const isLime = beam.color === "lime";
        const gradient =
          beam.direction === "down"
            ? isLime
              ? "linear-gradient(to bottom, transparent, rgba(200,255,0,0.85), #c8ff00)"
              : "linear-gradient(to bottom, transparent, rgba(123,94,167,0.85), #7b5ea7)"
            : isLime
            ? "linear-gradient(to top, transparent, rgba(200,255,0,0.85), #c8ff00)"
            : "linear-gradient(to top, transparent, rgba(123,94,167,0.85), #7b5ea7)";

        return (
          <motion.div
            key={`v-${i}`}
            style={{
              left: `${beam.leftPx}px`,
              background: gradient,
              boxShadow: isLime
                ? "0 0 12px rgba(200,255,0,0.55)"
                : "0 0 12px rgba(123,94,167,0.55)",
            }}
            initial={{
              top: beam.direction === "down" ? "-120px" : "105%",
              opacity: 0,
            }}
            animate={{
              top: beam.direction === "down" ? ["-120px", "108%"] : ["105%", "-120px"],
              opacity: [0, 0.9, 0.9, 0],
            }}
            transition={{
              duration: beam.duration,
              delay: beam.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute w-[1.5px] h-28 rounded-full"
          />
        );
      })}

      {/* Horizontal Glowing Beams (Left & Right along exact 64px horizontal lines) */}
      {horizontalBeams.map((beam, i) => {
        const isLime = beam.color === "lime";
        const gradient =
          beam.direction === "right"
            ? isLime
              ? "linear-gradient(to right, transparent, rgba(200,255,0,0.75), #c8ff00)"
              : "linear-gradient(to right, transparent, rgba(123,94,167,0.75), #7b5ea7)"
            : isLime
            ? "linear-gradient(to left, transparent, rgba(200,255,0,0.75), #c8ff00)"
            : "linear-gradient(to left, transparent, rgba(123,94,167,0.75), #7b5ea7)";

        return (
          <motion.div
            key={`h-${i}`}
            style={{
              top: `${beam.topPx}px`,
              background: gradient,
              boxShadow: isLime
                ? "0 0 12px rgba(200,255,0,0.45)"
                : "0 0 12px rgba(123,94,167,0.45)",
            }}
            initial={{
              left: beam.direction === "right" ? "-140px" : "105%",
              opacity: 0,
            }}
            animate={{
              left: beam.direction === "right" ? ["-140px", "108%"] : ["105%", "-140px"],
              opacity: [0, 0.8, 0.8, 0],
            }}
            transition={{
              duration: beam.duration,
              delay: beam.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute h-[1.5px] w-32 rounded-full"
          />
        );
      })}

      {/* Subtle pulsing intersection nodes */}
      {[
        { x: 128, y: 128, color: "#c8ff00", delay: 0.2 },
        { x: 320, y: 256, color: "#7b5ea7", delay: 1.4 },
        { x: 512, y: 448, color: "#c8ff00", delay: 0.8 },
        { x: 704, y: 128, color: "#c8ff00", delay: 2.1 },
        { x: 896, y: 640, color: "#7b5ea7", delay: 1.0 },
      ].map((node, i) => (
        <motion.span
          key={`node-${i}`}
          style={{
            left: `${node.x}px`,
            top: `${node.y}px`,
            backgroundColor: node.color,
            boxShadow: `0 0 10px ${node.color}`,
          }}
          animate={{ opacity: [0.1, 0.85, 0.1], scale: [0.8, 1.35, 0.8] }}
          transition={{ duration: 3.2, delay: node.delay, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full"
        />
      ))}
    </div>
  );
}
