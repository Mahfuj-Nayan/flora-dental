/* ===== components/services/ServicesGrid.tsx ===== */

import {
  ArrowRight,
  Smile,
  Sparkles,
  Activity,
  Shield,
  Heart,
  Zap,
} from "lucide-react";
import { services } from "@/lib/data";
import SectionHeader from "@/components/SectionHeader";

// Icon mapping
const iconMap: Record<string, React.ElementType> = {
  Smile,
  Sparkles,
  Activity,
  Shield,
  Heart,
  Zap,
};

// Color mapping
const colorMap: Record<string, string> = {
  teal: "bg-teal-100 dark:bg-teal-900/40 text-teal-600 dark:text-teal-400 border-teal-200 dark:border-teal-800",
  blue: "bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800",
  indigo:
    "bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-800",
  cyan: "bg-cyan-100 dark:bg-cyan-900/40 text-cyan-600 dark:text-cyan-400 border-cyan-200 dark:border-cyan-800",
  rose: "bg-rose-100 dark:bg-rose-900/40 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-800",
  amber:
    "bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800",
};

export default function ServicesGrid() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-950 tooth-bg">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <SectionHeader
          label="Areas of Expertise"
          title="Treatments We Specialise In"
          subtitle="A full spectrum of dental treatments to address every need — from prevention to transformation."
        />

        {/* Services Grid */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => {
            const Icon = iconMap[service.icon] || Smile;
            const colorClass = colorMap[service.color] || colorMap.teal;

            return (
              <div
                key={service.id}
                className="card card-hover p-6 group flex flex-col h-full"
                style={{ animationDelay: `${idx * 0.08}s` }}
              >
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 border ${colorClass} transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon className="w-7 h-7" />
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-3 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed flex-grow">
                  {service.description}
                </p>

                {/* Learn more hint */}
                <div className="mt-4 flex items-center gap-1 text-teal-600 dark:text-teal-400 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  Learn more
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
