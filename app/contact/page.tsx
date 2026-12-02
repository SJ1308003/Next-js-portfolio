import type { Metadata } from "next";
import ContactPageClient from "@/components/contact/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Sahil Jadwani — available for UI/UX design projects, collaborations and freelance work.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
