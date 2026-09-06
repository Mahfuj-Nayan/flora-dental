/* ===== components/home/DoctorProfile.tsx ===== */

import { GraduationCap, Award, Stethoscope, BadgeCheck } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";
import { useTranslations } from "next-intl";

// Configuration array stripped of English text
const credentialsConfig = [
  {
    id: "edu",
    icon: GraduationCap,
  },
  {
    id: "training",
    icon: Award,
  },
  {
    id: "consultant",
    icon: Stethoscope,
  },
  {
    id: "reg",
    icon: BadgeCheck,
  },
];

export default function DoctorProfile() {
  const t = useTranslations("Home.DoctorProfile");

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 12-column grid for precise width control */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Image Section - Spans 5 columns. Order classes removed so it appears first on mobile */}
          <div className="relative lg:col-span-5 w-full max-w-lg lg:max-w-none mx-auto pt-6 sm:pt-10 lg:pt-0 pr-6 pb-6 sm:pr-10 sm:pb-10 group">
            {/* Main Image Container */}
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl ring-1 ring-slate-900/5 dark:ring-white/10 bg-slate-100 dark:bg-slate-800 z-10">
              <img
                src="/doctor_profile_image.jpeg"
                alt={t("imageAlt")}
                className="w-full h-[400px] sm:h-[480px] lg:h-[520px] object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              {/* Subtle inner shadow/gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>

            {/* Decorative Offset Frame 1 (Inner Line) */}
            <div className="absolute bottom-3 right-3 sm:bottom-5 sm:right-5 w-[85%] h-[85%] border-b-[3px] border-r-[3px] border-primary-brand/80 dark:border-primary-brand/70 rounded-br-xl sm:rounded-br-2xl z-0 transition-transform duration-500 group-hover:translate-x-1 group-hover:translate-y-1" />

            {/* Decorative Offset Frame 2 (Outer Line) */}
            <div className="absolute bottom-0 right-0 w-[70%] h-[70%] border-b-[3px] border-r-[3px] border-primary-brand/40 dark:border-primary-brand/30 rounded-br-xl sm:rounded-br-2xl z-0 transition-transform duration-500 group-hover:translate-x-2 group-hover:translate-y-2 delay-75" />

            {/* Optional subtle accent block */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary-brand/10 dark:bg-primary-brand/5 rounded-2xl -z-10" />
          </div>

          {/* Content Section - Spans 7 columns. Naturally flows after image on mobile */}
          <div className="lg:col-span-7">
            <div className="mb-8">
              <SectionHeader
                label={t("header.label")}
                title={t("header.title")}
                subtitle={t("header.subtitle")}
                centered={false}
              />
            </div>

            {/* Credentials Grid - Updated to horizontal layout to reduce height */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {credentialsConfig.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.id}
                    className="flex flex-row items-center gap-4 group p-4 bg-background rounded-2xl border border-surface-glass shadow-sm hover:shadow-md transition-all hover:border-hover"
                  >
                    <div className="w-12 h-12 bg-background1 group-hover:bg-teal-50 dark:group-hover:bg-teal-900/30 transition-colors rounded-xl flex items-center justify-center flex-shrink-0 border border-slate-100 dark:border-slate-800 group-hover:border-teal-100 dark:group-hover:border-teal-800">
                      <Icon className="w-6 h-6 text-primary-brand transition-colors" />
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-foreground text-base lg:text-base mb-0.5 leading-snug">
                        {t(`credentials.${item.id}.title`)}
                      </p>
                      <p className="text-foreground-subtle text-sm sm:text-sm font-medium leading-relaxed">
                        {t(`credentials.${item.id}.desc`)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
