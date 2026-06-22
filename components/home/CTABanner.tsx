/* ===== components/home/CTABanner.tsx ===== */

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTABanner() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-teal-600 to-teal-800 dark:from-teal-800 dark:to-slate-900 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 tooth-bg opacity-30" />

      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-400/20 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative max-w-3xl mx-auto text-center">
        <h2
          className="text-3xl sm:text-4xl lg:text-5xl text-white mb-4 sm:mb-6 leading-tight"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Ready for Your Brightest Smile?
        </h2>

        <p className="text-teal-100 text-base sm:text-lg mb-8 sm:mb-10 leading-relaxed max-w-2xl mx-auto">
          Book your consultation today and take the first step toward the
          confident, healthy smile you deserve.
        </p>

        <Link
          href="/contact"
          className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-white text-teal-700 font-semibold rounded-full shadow-xl hover:bg-teal-50 transition-all duration-300 hover:-translate-y-0.5"
        >
          Book Your Free Consultation
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </section>
  );
}
