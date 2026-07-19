/* ===== components/pricing/CTASection.tsx ===== */

import { Link } from "@/i18n/navigation";
import { ArrowRight } from "lucide-react";

export default function PricingCTASection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto">
        {/* CTA Card */}
        <div className="bg-gradient-to-br from-teal-600 to-teal-800 dark:from-teal-700 dark:to-slate-900 rounded-3xl p-8 sm:p-12 lg:p-16 text-center relative overflow-hidden">
          {/* Background pattern */}
          <div className="absolute inset-0 tooth-bg opacity-20" />

          {/* Decorative blobs */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-400/20 rounded-full blur-3xl pointer-events-none" />

          {/* Content */}
          <div className="relative">
            {/* Heading */}
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl text-white mb-4 sm:mb-6 leading-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Ready to Start Your Treatment?
            </h2>

            {/* Description */}
            <p className="text-teal-100 text-base sm:text-lg mb-8 sm:mb-10 leading-relaxed max-w-2xl mx-auto">
              Contact us for a personalised quote. We&apos;ll create a custom
              treatment plan that fits both your dental goals and your budget.
            </p>

            {/* CTA Button */}
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-white text-teal-700 font-semibold rounded-full shadow-xl hover:bg-teal-50 transition-all duration-300 hover:-translate-y-0.5"
            >
              Book a Free Consultation
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
