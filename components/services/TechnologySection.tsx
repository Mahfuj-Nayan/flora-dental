/* ===== components/services/TechnologySection.tsx ===== */

import { Link } from "@/i18n/navigation";
import {
  ScanLine,
  Zap,
  Camera,
  Cpu,
  Wind,
  Shield,
  ArrowRight,
} from "lucide-react";
import { technologies } from "@/lib/data";
import SectionHeader from "@/components/SectionHeader";

// Icon mapping
const iconMap: Record<string, React.ElementType> = {
  ScanLine,
  Zap,
  Camera,
  Cpu,
  Wind,
  Shield,
};

export default function TechnologySection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-slate-900 dark:bg-slate-950 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 tooth-bg opacity-30" />

      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-teal-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <SectionHeader
          label="Our Technology"
          title="State-of-the-Art Instruments"
          subtitle="We invest in the latest dental technology because you deserve the most accurate, comfortable, and efficient treatment possible."
          light
        />

        {/* Technology Grid */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {technologies.map((tech, idx) => {
            const Icon = iconMap[tech.icon] || Zap;

            return (
              <div
                key={tech.id}
                className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-500/40 rounded-2xl p-6 transition-all duration-300 group cursor-default"
                style={{ animationDelay: `${idx * 0.07}s` }}
              >
                {/* Icon */}
                <div className="w-12 h-12 bg-teal-500/20 group-hover:bg-teal-500/30 border border-teal-500/30 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:shadow-glow">
                  <Icon className="w-6 h-6 text-teal-400" />
                </div>

                {/* Title */}
                <h3 className="text-white font-semibold mb-2 sm:mb-3 group-hover:text-teal-300 transition-colors">
                  {tech.title}
                </h3>

                {/* Description */}
                <p className="text-slate-400 text-sm leading-relaxed">
                  {tech.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 sm:mt-14 text-center">
          <p className="text-slate-400 mb-6 text-sm sm:text-base">
            Questions about our technology or want to see it in person?
          </p>
          <Link href="/contact" className="btn-primary">
            Schedule a Tour
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
