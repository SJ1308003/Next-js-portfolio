"use client";
import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const cursorDot = useRef<HTMLDivElement>(null);
  const cursorRing = useRef<HTMLDivElement>(null);
  const [cursorType, setCursorType] = useState<"default" | "hover" | "text" | "label">("default");
  const [cursorLabel, setCursorLabel] = useState<string>("");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setIsVisible(true);

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let animFrame: number;

    const lerp = (a: number, b: number, n: number) => a + (b - a) * n;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const animate = () => {
      if (cursorDot.current) {
        cursorDot.current.style.left = `${mouseX}px`;
        cursorDot.current.style.top = `${mouseY}px`;
      }
      ringX = lerp(ringX, mouseX, 0.16);
      ringY = lerp(ringY, mouseY, 0.16);
      if (cursorRing.current) {
        cursorRing.current.style.left = `${ringX}px`;
        cursorRing.current.style.top = `${ringY}px`;
      }
      animFrame = requestAnimationFrame(animate);
    };
    animate();

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const labelTarget = target.closest("[data-cursor-label]") as HTMLElement | null;
      if (labelTarget?.dataset.cursorLabel) {
        setCursorLabel(labelTarget.dataset.cursorLabel);
        setCursorType("label");
        return;
      }

      setCursorLabel("");
      if (target.closest("a, button, input, select, textarea, [data-cursor='hover']")) {
        setCursorType("hover");
      } else if (target.closest("p, h1, h2, h3, h4, h5, h6, [data-cursor='text']")) {
        setCursorType("text");
      } else {
        setCursorType("default");
      }
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseover", onMouseOver);
    document.documentElement.addEventListener("mouseleave", onMouseLeave);
    document.documentElement.addEventListener("mouseenter", onMouseEnter);

    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
      document.documentElement.removeEventListener("mouseenter", onMouseEnter);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      <div
        ref={cursorDot}
        className="pointer-events-none fixed z-[9999] -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-150"
        style={{
          width: cursorType === "label" ? "0px" : cursorType === "hover" ? "8px" : "6px",
          height: cursorType === "label" ? "0px" : cursorType === "hover" ? "8px" : "6px",
          background: "#c8ff00",
          opacity: isVisible && cursorType !== "label" ? 1 : 0,
        }}
      />
      <div
        ref={cursorRing}
        className="pointer-events-none fixed z-[9998] -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center transition-[width,height,background-color,border-color,opacity] duration-200"
        style={{
          width:
            cursorType === "label"
              ? "74px"
              : cursorType === "hover"
              ? "44px"
              : cursorType === "text"
              ? "52px"
              : "32px",
          height:
            cursorType === "label"
              ? "74px"
              : cursorType === "hover"
              ? "44px"
              : cursorType === "text"
              ? "26px"
              : "32px",
          backgroundColor: cursorType === "label" ? "#c8ff00" : "transparent",
          border: cursorType === "label" ? "1px solid #c8ff00" : "1px solid rgba(200,255,0,0.7)",
          opacity: isVisible ? (cursorType === "label" ? 0.96 : 0.65) : 0,
          mixBlendMode: cursorType === "label" ? "normal" : "difference",
        }}
      >
        {cursorType === "label" && cursorLabel && (
          <span className="font-mono text-[10px] font-medium tracking-wider text-[#0a0a0a] uppercase">
            {cursorLabel}
          </span>
        )}
      </div>
    </>
  );
}
