/* ===== components/services/TechnologySection.tsx ===== */

import { ScanLine, Zap, Camera, Cpu, Wind, Shield } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import { useTranslations } from "next-intl";

// 1. Static config array inside the component (text removed)
const technologiesConfig = [
  { id: "1", icon: "ScanLine" },
  { id: "2", icon: "Zap" },
  { id: "3", icon: "Camera" },
  { id: "4", icon: "Cpu" },
  { id: "5", icon: "Wind" },
  { id: "6", icon: "Shield" },
];

// 2. Icon mapping
const iconMap: Record<string, React.ElementType> = {
  ScanLine,
  Zap,
  Camera,
  Cpu,
  Wind,
  Shield,
};

export default function TechnologySection() {
  const t = useTranslations("Services.Technology");

  return (
    <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-slate-900 dark:bg-slate-950 relative overflow-hidden">
      {/* Content */}
      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <SectionHeader
          label={t("header.label")}
          title={t("header.title")}
          subtitle={t("header.subtitle")}
          light
        />

        {/* Technology Grid */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {technologiesConfig.map((tech, idx) => {
            const Icon = iconMap[tech.icon] || Zap;

            return (
              <div
                key={tech.id}
                className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary-light/40 rounded-2xl p-6 transition-all duration-300 group cursor-default"
                style={{ animationDelay: `${idx * 0.07}s` }}
              >
                {/* Icon */}
                <div className="w-12 h-12 bg-primary-light/20 group-hover:bg-primary-light/30 border border-primary-light/30 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:shadow-glow">
                  <Icon className="w-6 h-6 text-primary-light" />
                </div>

                {/* Title */}
                <h3 className="text-white font-semibold mb-2 sm:mb-3 group-hover:text-primary-light transition-colors">
                  {t(`items.${tech.id}.title`)}
                </h3>

                {/* Description */}
                <p className="text-slate-400 text-sm leading-relaxed">
                  {t(`items.${tech.id}.description`)}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 sm:mt-14 text-center">
          <p className="text-slate-400 mb-6 text-sm sm:text-base">
            {t("bottomText")}
          </p>
        </div>
      </div>
    </section>
  );
}
