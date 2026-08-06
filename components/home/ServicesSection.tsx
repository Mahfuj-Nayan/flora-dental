"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import SectionHeader from "@/components/SectionHeader";

interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
}

const services: Service[] = [
  {
    id: "extraction",
    title: "Tooth Extraction",
    description:
      "Painless and safe removal of problematic or wisdom teeth, ensuring a comfortable experience and rapid recovery with our advanced, localized numbing techniques.",
    image:
      "https://images.unsplash.com/photo-1598256989800-fea5f0615f28?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "root-canal",
    title: "Root Canal Therapy",
    description:
      "Expert endodontic treatment designed to save severely infected teeth, utilizing state-of-the-art microscopic technology to ensure precision and long-lasting relief.",
    image:
      "https://images.unsplash.com/photo-1609840114035-3c981b782dea?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "implants",
    title: "Dental Implants",
    description:
      "Permanent, natural-looking replacements for missing teeth. Our custom-milled implants fully restore your confident smile, jawbone health, and chewing functionality.",
    image:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "whitening",
    title: "Teeth Whitening",
    description:
      "Professional grade whitening treatments for a significantly brighter, more radiant smile. See deeply visible, stain-free results in just one short visit to our clinic.",
    image:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "cleaning",
    title: "General Cleaning",
    description:
      "Comprehensive oral hygiene, professional plaque and tartar removal, and tailored preventative care instructions to maintain your perfect dental health year-round.",
    image:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80",
  },
];

export default function ServicesSection() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  useEffect(() => {
    // Slightly increased interval to match the slower animation
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % services.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-950 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="Our Services"
          title="Comprehensive Dental Care"
          subtitle="From routine checkups to advanced procedures, explore the specialized treatments we offer to keep your smile healthy."
        />

        <div className="mt-16 sm:mt-20 w-auto overflow-hidden">
          <Link
            href="/services"
            className="block cursor-pointer group outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            <div className="relative h-[480px] sm:h-[550px] lg:h-[650px] flex items-center justify-center">
              {services.map((service, idx) => {
                const isCurrent = idx === currentIndex;
                const isPrev =
                  idx ===
                  (currentIndex - 1 + services.length) % services.length;
                const isNext = idx === (currentIndex + 1) % services.length;

                const isHidden = !isCurrent && !isPrev && !isNext;

                return (
                  <motion.div
                    key={service.id}
                    // Dropped 'shadow-card' to prevent conflicts with Framer Motion's animated boxShadow
                    className="absolute flex flex-col w-[65vw] sm:w-[450px] lg:w-[650px] h-full bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800"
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
                      opacity: isCurrent ? 1 : isHidden ? 0 : 0.3,
                      boxShadow: isCurrent
                        ? "0 25px 50px -12px rgb(0 0 0 / 0.25)"
                        : "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                    }}
                    transition={{
                      duration: 1.2,
                      ease: [0.32, 0.72, 0, 1],
                    }}
                  >
                    {/* Image Area - Added shrink-0, dropped w-full */}
                    <div className="relative h-[60%] shrink-0 bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105"
                      />
                    </div>

                    {/* Text Area - Replaced h-[40%] with flex-1, dropped z-10 */}
                    <div className="flex-1 flex flex-col justify-center items-center p-6 sm:p-8 text-center">
                      <div className="w-8 h-1 bg-teal-500 rounded-full mb-3 transition-all duration-700 group-hover:w-16 group-hover:bg-teal-400" />
                      <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-2 sm:mb-3 tracking-tight">
                        {service.title}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2 sm:line-clamp-3">
                        {service.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-14 text-center">
              <span className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-teal-600 dark:text-teal-400 group-hover:text-teal-700 dark:group-hover:text-teal-300 transition-colors">
                Explore all treatments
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
