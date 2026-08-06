/* ===== app/pricing/page.tsx ===== */

import type { Metadata } from "next";
import PricingHeroSection from "@/components/pricing/HeroSection";
import NoticeBanner from "@/components/pricing/NoticeBanner";
import PricingTables from "@/components/pricing/PricingTables";
import PaymentOptions from "@/components/pricing/PaymentOptions";
import PricingCTASection from "@/components/pricing/CTASection";

export const metadata: Metadata = {
  title: "Price List — Transparent Dental Treatment Costs",
  description:
    "Browse clear, honest pricing for all dental treatments at BrightSmile Dental, Dhaka. No hidden fees, no surprises.",
};

export default function PricingPage() {
  return (
    <>
      <PricingHeroSection />
      <NoticeBanner />
      <PricingTables />
      <PaymentOptions />
      <PricingCTASection />
    </>
  );
}
