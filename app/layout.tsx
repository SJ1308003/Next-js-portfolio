import type { Metadata } from "next";
import {
  Space_Grotesk,
  DM_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/layout/CustomCursor";
import PageTransition from "@/components/layout/PageTransition";
import Preloader from "@/components/layout/Preloader";
import ScrollProgress from "@/components/layout/ScrollProgress";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | Sahil Jadwani — UI/UX Designer",
    default: "Sahil Jadwani — UI/UX & Digital Experience Designer",
  },
  description:
    "Sahil Jadwani is a UI/UX Designer and Digital Experience Designer based in India, crafting intuitive, meaningful and visually compelling digital experiences.",
  keywords: [
    "UI/UX Designer",
    "Digital Experience Designer",
    "Product Designer",
    "Interaction Designer",
    "Sahil Jadwani",
    "India",
    "Portfolio",
  ],
  authors: [{ name: "Sahil Jadwani" }],
  creator: "Sahil Jadwani",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Sahil Jadwani Portfolio",
    title: "Sahil Jadwani — UI/UX & Digital Experience Designer",
    description:
      "I transform complex ideas into intuitive, meaningful and visually compelling digital experiences.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sahil Jadwani — UI/UX Designer",
    description:
      "I transform complex ideas into intuitive, meaningful and visually compelling digital experiences.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#0a0a0a] text-[#f0ede8] font-body antialiased selection:bg-[#c8ff00] selection:text-[#0a0a0a]">
        <Preloader />
        <ScrollProgress />
        <CustomCursor />
        <Navigation />
        <main className="min-h-screen">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}
