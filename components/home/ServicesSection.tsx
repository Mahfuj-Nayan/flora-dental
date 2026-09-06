/* ===== components/home/ServicesSection.tsx ===== */
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import SectionHeader from "@/components/SectionHeader";

interface ServiceConfigItem {
  id: string;
  image: string;
}

const servicesConfig: ServiceConfigItem[] = [
  {
    id: "consultation-diagnostics",
    image: "/services/consultation-examination.jpg",
  },
  {
    id: "scaling-polishing",
    image: "/services/dental-SPA.jpg",
  },
  {
    id: "root-canal-treatment",
    image: "/services/root-canal-treatment.jpg",
  },
  {
    id: "fillings-gap-closure",
    image: "/services/gap-filling-closure.jpg",
  },
  {
    id: "crowns-bridges-zirconia",
    image: "/services/zirconia-crown-placement.jpg",
  },
  {
    id: "extractions-oral-surgery",
    image: "/services/tooth-extractions.jpg",
  },
  {
    id: "pediatric-dentistry",
    image: "/services/child-care.jpg",
  },
  {
    id: "orthodontics-whitening-guards",
    image: "/services/orthodontics-whitening.jpg",
  },
];

export default function ServicesSection() {
  const t = useTranslations("Home.ServicesSection");
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % servicesConfig.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-background1 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label={t("header.label")}
          title={t("header.title")}
          subtitle={t("header.subtitle")}
        />

        <div className="mt-16 sm:mt-20 w-auto overflow-hidden">
          <Link
            href="/services"
            className="block cursor-pointer group outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            {/* Outer container maintains a fixed height to prevent page layout jumps, but cards center themselves inside it */}
            <div className="relative h-[460px] sm:h-[520px] lg:h-[600px] flex items-center justify-center">
              {servicesConfig.map((service, idx) => {
                const isCurrent = idx === currentIndex;
                const isPrev =
                  idx ===
                  (currentIndex - 1 + servicesConfig.length) %
                    servicesConfig.length;
                const isNext =
                  idx === (currentIndex + 1) % servicesConfig.length;

                const isHidden = !isCurrent && !isPrev && !isNext;

                return (
                  <motion.div
                    key={service.id}
                    // Removed `h-full` so the card shrink-wraps its contents vertically
                    className="absolute flex flex-col w-[65vw] sm:w-[450px] lg:w-[650px] bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800"
                    initial={false}
                    animate={{
                      x: isCurrent
                        ? "0%"
                        : isPrev
                          ? "-60%"
                          : isNext
                            ? "60%"
                            : "0%",
                      scale: isCurrent ? 1 : isPrev || isNext ? 0.6 : 0.5,
                      zIndex: isCurrent ? 30 : isPrev || isNext ? 20 : 10,
                      opacity: isCurrent ? 1 : isHidden ? 0 : 0.4,
                      boxShadow: isCurrent
                        ? "0 25px 50px -12px rgb(0 0 0 / 0.25)"
                        : "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                    }}
                    transition={{
                      duration: 1.2,
                      ease: [0.32, 0.72, 0, 1],
                    }}
                  >
                    {/* Image Area - Replaced height percentage (60%) with fixed responsive heights */}
                    <div className="relative h-[220px] sm:h-[280px] lg:h-[360px] shrink-0 bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <img
                        src={service.image}
                        alt={t(`items.${service.id}.imageAlt`)}
                        className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105"
                      />
                    </div>

                    {/* Text Area - Removed flex-1 and justify-center so it fits tightly to the text */}
                    <div className="flex flex-col items-center p-6 sm:p-8 text-center">
                      <div className="w-8 h-1 bg-teal-500 rounded-full mb-3 transition-all duration-700 group-hover:w-16 group-hover:bg-teal-400" />
                      <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-2 sm:mb-3 tracking-tight">
                        {t(`items.${service.id}.title`)}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2 sm:line-clamp-3">
                        {t(`items.${service.id}.description`)}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-14 text-center">
              <span className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-foreground-muted group-hover:text-primary-brand">
                {t("exploreAll")}
                <svg
                  className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
