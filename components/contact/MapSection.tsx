/* ===== components/contact/MapSection.tsx ===== */

import { siteConfig } from "@/lib/data";
import SectionHeader from "@/components/SectionHeader";

export default function MapSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <SectionHeader
          label="Find Us"
          title="Our Location"
          subtitle="Located in the heart of Uttara, Dhaka. Easily accessible by bus, CNG, and Uber/Pathao."
        />

        {/* Map Container */}
        <div className="mt-12 sm:mt-14 relative rounded-3xl overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800 h-[420px] sm:h-[480px] lg:h-[520px]">
          <iframe
            src={siteConfig.mapEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Flora Advanced Dental — Uttara, Dhaka Map"
            className="map-frame"
          />

          {/* Overlay Info Card */}
          <div className="absolute bottom-6 left-6 bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-4 sm:p-5 border border-slate-100 dark:border-slate-800 max-w-xs animate-fade-in">
            <p className="font-semibold text-slate-800 dark:text-white text-sm sm:text-base mb-2">
              🏥 Flora Advanced Dental
            </p>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-3">
              {siteConfig.address}
            </p>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-teal-600 dark:text-teal-400 text-xs font-medium hover:text-teal-700 dark:hover:text-teal-300 transition-colors"
            >
              Open in Google Maps →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
