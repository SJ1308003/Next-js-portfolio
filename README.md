# Sahil Jadwani — Interactive UI/UX Portfolio

Custom Next.js 16 + TypeScript + Tailwind CSS v4 + Framer Motion + GSAP + React Three Fiber portfolio website.

## Quick Start (Offline / Local Setup)

1. Open a terminal inside this folder:
   ```bash
   cd sahil-portfolio
   ```
2. Install dependencies (first time only):
   ```bash
   npm install
   ```
3. Run the local development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

For a production build:
```bash
npm run build
npm run start
```

---

## Where to Edit Content & Assets

All portfolio copy and media are cleanly separated from components so you can edit everything in seconds:

- **Personal Info, Bio, Education, Social Links & Email**
  `lib/data/profile.ts`
- **Projects & Full 15-Section Case Studies**
  `lib/data/projects.ts`
- **Work Experience Timeline**
  `lib/data/experience.ts`
- **Core Skills, Tools & Expertise**
  `lib/data/skills.ts`
- **Portrait & Project Images**
  `public/images/sahil-portrait.jpg`
  `public/images/projects/*.jpg`
- **Downloadable Resume PDF**
  `public/resume/Sahil-Jadwani-Resume.pdf` (served via `/api/resume`)
- **Contact Form Email Delivery**
  `app/api/contact/route.ts` (uses FormSubmit to `sahil.jadwani2003@gmail.com` out of the box, or optional `RESEND_API_KEY` in `.env.local`)
- **Fonts & Color Tokens**
  `app/layout.tsx` (`Space Grotesk`, `DM Sans`, `JetBrains Mono`) & `app/globals.css`

---

## Project Structure

- `app/` — App Router pages (`/`, `/work`, `/work/[slug]`, `/about`, `/experience`, `/contact`, `/api/contact`, `/api/resume`)
- `components/home/` — `Hero`, `Marquee`, `SelectedWork`, `AboutPreview`, `Expertise`, `ExperienceTimeline`, `ContactCTA`
- `components/layout/` — `Navigation`, `Footer`, `CustomCursor`, `Preloader`, `ScrollProgress`, `PageTransition`
- `components/ui/` — `AnimatedGridBeams`, `Magnetic`, `SpotlightCard`, `RevealImage`, `SplitText`, `ProjectVisualPreview`
- `components/work/` — `ProjectGrid`, `CaseStudyLayout`
- `components/about/`, `components/experience/`, `components/contact/` — Subpage client views
