/* ===== app/services/page.tsx ===== */

import type { Metadata } from "next";
import ServicesHeroSection from "@/components/services/HeroSection";
import DoctorProfile from "@/components/services/DoctorProfile";
import ServicesGrid from "@/components/services/ServicesGrid";
import TechnologySection from "@/components/services/TechnologySection";
import TreatmentProcess from "@/components/services/TreatmentProcess";
import DetailedServices from "@/components/services/DetailedServices";

export const metadata: Metadata = {
  title: "Services — Our Dental Treatments & Technology",
  description:
    "Flora Advanced Dental offers general dentistry, cosmetic dentistry, orthodontics, implants, and more — led by Dr. Nadia Rahman, FCPS.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHeroSection />
      {/* <DoctorProfile /> */}
      {/* <ServicesGrid /> */}
      <DetailedServices />
      <TechnologySection />
      <TreatmentProcess />
    </>
  );
}
