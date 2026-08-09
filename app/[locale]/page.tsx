/* ===== app/page.tsx ===== */

import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import StatsStrip from "@/components/home/StatsStrip";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import ReviewsSection from "@/components/home/ReviewsSection";
import LocationSection from "@/components/home/LocationSection";
import CTABanner from "@/components/home/CTABanner";
import ServicesSection from "@/components/home/ServicesSection";
import DoctorProfile from "@/components/home/DoctorProfile";

export const metadata: Metadata = {
  title: "BrightSmile Dental — World-Class Dental Care in Dhaka",
  description:
    "Experience gentle, expert dental care at BrightSmile Dental, Uttara, Dhaka. Cosmetic dentistry, orthodontics, implants, and more. Book your appointment today.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsStrip />
      <DoctorProfile />

      {/* <ReviewsSection /> */}
      <ServicesSection />
      <WhyChooseUs />
      <LocationSection />
      <CTABanner />
    </>
  );
}
