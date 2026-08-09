/* ===== components/home/WhyChooseUs.tsx ===== */

import { Shield, Heart, Zap, Clock, CheckCircle2 } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";

const features = [
  {
    icon: Shield,
    title: "Safe & Hygienic",
    points: [
      "Strict sterilization protocols",
      "Meticulously clean environment",
      "Absolute peace of mind",
    ],
  },
  {
    icon: Heart,
    title: "Gentle, Painless Care",
    points: [
      "Advanced local anesthesia",
      "Compassionate, calm approach",
      "Anxiety-free experience",
    ],
  },
  {
    icon: Zap,
    title: "Modern Technology",
    points: [
      "State-of-the-art equipment",
      "3D scanning & digital X-rays",
      "Faster, highly precise treatments",
    ],
  },
  {
    icon: Clock,
    title: "Flexible Scheduling",
    points: [
      "Convenient appointment times",
      "Evening and weekend slots",
      "Designed for busy lifestyles",
    ],
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="mb-16">
          <SectionHeader
            label="Why Choose Us"
            title="Experience the BrightSmile Difference"
            subtitle="We combine world-class dental expertise with a patient-first approach to ensure your comfort, health, and confidence."
            centered={true}
          />
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="p-0 group relative bg-card-background rounded-2xl py-6 px-4 sm:py-8 sm:px-6  shadow-sm hover:shadow-xl ring-1 ring-slate-900/5 dark:ring-white/10 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
              >
                {/* Subtle top border highlight on hover */}
                <div className="absolute top-0 left-0 w-full h-1 bg-primary-brand transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out" />

                {/* Icon Container */}
                <div className="w-14 h-14 bg-primary-brand/10 dark:bg-primary-brand/20 text-primary-brand rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary-brand group-hover:text-white transition-all duration-300">
                  <Icon className="w-7 h-7" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
                  {feature.title}
                </h3>

                {/* Bullet Points List */}
                <ul className="space-y-3">
                  {feature.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary-brand shrink-0 mt-0.5 opacity-80" />
                      <span className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-tight">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
