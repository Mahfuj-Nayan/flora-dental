"use client";

import {
  ShieldCheck,
  HeartPulse,
  Cpu,
  Clock,
  Building2,
  Users,
  PhoneCall,
  Wallet,
} from "lucide-react";
import { useTranslations } from "next-intl";
import SectionHeader from "@/components/SectionHeader";

const features = [
  {
    icon: Building2,
    key: "modernClinic",
  },
  {
    icon: Users,
    key: "expertTeam",
  },
  {
    icon: PhoneCall,
    key: "support247",
  },
  {
    icon: Wallet,
    key: "affordableCost",
  },
  {
    icon: ShieldCheck,
    key: "safeAndHygienic",
  },
  {
    icon: HeartPulse,
    key: "gentleCare",
  },
  {
    icon: Cpu,
    key: "advancedTech",
  },
  {
    icon: Clock,
    key: "fastBooking",
  },
];

export default function WhyChooseUs() {
  const t = useTranslations("Home.WhyChooseUs");

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="mb-20">
          <SectionHeader
            label={t("header.label")}
            title={t("header.title")}
            subtitle={t("header.subtitle")}
            centered={true}
          />
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group relative pt-6 drop-shadow-sm hover:drop-shadow-md transition-all duration-300"
              >
                {/* Overlapping Icon Box */}
                <div className="absolute top-0 left-6 w-14 h-14 bg-primary-brand/10 dark:bg-primary-brand/20 flex items-center justify-center rounded-sm z-10 transition-colors duration-300 group-hover:bg-primary-brand text-primary-brand group-hover:text-white">
                  <Icon className="w-7 h-7" />
                </div>

                {/* Card Body with Cut Corner */}
                <div
                  className="bg-card-background h-full pt-12 pb-8 px-6 transition-transform duration-300 group-hover:-translate-y-1"
                  style={{
                    clipPath:
                      "polygon(0 0, 100% 0, 100% calc(100% - 24px), calc(100% - 24px) 100%, 0 100%)",
                  }}
                >
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                    {t(`features.${feature.key}.title`)}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    {t(`features.${feature.key}.desc`)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
