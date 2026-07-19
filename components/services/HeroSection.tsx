/* ===== components/services/HeroSection.tsx ===== */

import { Link } from "@/i18n/navigation";
import { ArrowRight } from "lucide-react";

export default function ServicesHeroSection() {
  return (
    <section className="relative py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-teal-50 via-white to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-teal-950/20 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 tooth-bg" />

      {/* Decorative blob */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-teal-200/20 dark:bg-teal-700/10 rounded-full blur-3xl pointer-events-none" />

      {/* Content */}
      <div className="relative max-w-4xl mx-auto text-center">
        {/* Label */}
        <span className="section-label justify-center">
          <span className="w-6 h-px bg-teal-500" />
          What We Offer
          <span className="w-6 h-px bg-teal-500" />
        </span>

        {/* Heading */}
        <h1 className="section-title mb-6 sm:mb-8">
          Comprehensive Dental Care, Under One Roof
        </h1>

        {/* Description */}
        <p className="section-subtitle mb-8 sm:mb-10">
          From routine check-ups to complete smile transformations — every
          service delivered with precision, compassion, and the latest
          technology.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
          <Link href="/contact" className="btn-primary justify-center">
            Book Appointment
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link href="/pricing" className="btn-secondary justify-center">
            View Price List
          </Link>
        </div>
      </div>
    </section>
  );
}
