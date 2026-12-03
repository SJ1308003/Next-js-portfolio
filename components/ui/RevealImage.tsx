"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

interface RevealImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  parallax?: boolean;
  children?: React.ReactNode;
}

export default function RevealImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  priority = false,
  parallax = true,
  children,
}: RevealImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current || !imgRef.current) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      gsap.fromTo(
        containerRef.current,
        { clipPath: "inset(10% 0% 10% 0%)", opacity: 0.45 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 92%",
            end: "bottom 4%",
            toggleActions: "play reverse play reverse",
          },
        }
      );

      gsap.fromTo(
        imgRef.current,
        { scale: 1.1 },
        {
          scale: 1.01,
          duration: 0.95,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 92%",
            end: "bottom 4%",
            toggleActions: "play reverse play reverse",
          },
        }
      );

      if (parallax) {
        gsap.fromTo(
          imgRef.current,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        className={`w-full h-full object-cover will-change-transform ${imgClassName}`}
      />
      {children}
    </div>
  );
}
