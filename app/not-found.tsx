import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6 py-20">
      <p className="font-mono text-xs text-[#c8ff00] tracking-widest uppercase mb-4">
        404 / Route Not Found
      </p>
      <h1 className="font-display font-bold text-6xl sm:text-7xl md:text-8xl text-[#f0ede8] leading-none tracking-tight mb-6">
        Lost in{" "}
        <span className="text-gradient-lime">
          Space
        </span>
      </h1>
      <p className="text-[#888] font-body max-w-sm mb-10">
        This page doesn&apos;t exist—return home to explore selected UI/UX case studies.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 bg-[#c8ff00] text-[#0a0a0a] font-display font-bold px-8 py-4 rounded-full text-sm hover:bg-[#f0ede8] transition-colors duration-300"
      >
        Return Home →
      </Link>
    </div>
  );
}
