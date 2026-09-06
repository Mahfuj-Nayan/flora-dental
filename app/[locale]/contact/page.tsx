/* ===== app/contact/page.tsx ===== */

import type { Metadata } from "next";
import ContactHeroSection from "@/components/contact/HeroSection";
import ContentSection from "@/components/contact/ContentSection";
import MapSection from "@/components/contact/MapSection";

export const metadata: Metadata = {
  title: "Contact Us — Book Your Dental Appointment",
  description:
    "Get in touch with Flora Advanced Dental in Uttara, Dhaka. Book appointments, ask questions, or visit us in person. Open 9 AM – 8 PM daily.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHeroSection />
      <ContentSection />
      <MapSection />
    </>
  );
}
