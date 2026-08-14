/* ===== components/services/TreatmentProcess.tsx ===== */

import SectionHeader from "@/components/SectionHeader";
import { useTranslations } from "next-intl";

// 1. Static config array with text removed
const processConfig = [
  { step: "01" },
  { step: "02" },
  { step: "03" },
  { step: "04" },
];

export default function TreatmentProcess() {
  const t = useTranslations("Services.Process");

  return (
    <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <SectionHeader
          label={t("header.label")}
          title={t("header.title")}
          subtitle={t("header.subtitle")}
        />

        {/* Steps Grid */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 relative">
          {/* Connector Line - Desktop Only */}
          <div className="absolute top-12 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-light-brand via-mid-brand to-light-brand hidden lg:block" />

          {/* Steps */}
          {processConfig.map(({ step }, idx) => (
            <div
              key={step}
              className="relative text-center"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              {/* Step number circle */}
              <div className="w-20 h-20 bg-gradient-to-br from-banner-via to-primary-light text-white rounded-full flex items-center justify-center mx-auto mb-5 sm:mb-6 shadow-glow relative z-10 group-hover:scale-110 transition-transform">
                <span
                  className="text-lg sm:text-xl font-bold"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {step}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-semibold text-slate-800 dark:text-white mb-2 sm:mb-3 text-base sm:text-lg">
                {t(`items.${step}.title`)}
              </h3>

              {/* Description */}
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                {t(`items.${step}.desc`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
