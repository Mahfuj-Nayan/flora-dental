/* ===== components/home/WhyChooseUs.tsx ===== */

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
import SectionHeader from "@/components/SectionHeader";

const features = [
  {
    icon: Building2,
    title: "Modern Clinic",
    desc: "State-of-the-art dental facilities designed specifically for your comfort.",
  },
  {
    icon: Users,
    title: "Expert Team",
    desc: "Highly qualified professionals dedicated to your long-term oral health.",
  },
  {
    icon: PhoneCall,
    title: "24/7 Support",
    desc: "Round-the-clock emergency assistance when you need it most.",
  },
  {
    icon: Wallet,
    title: "Affordable Cost",
    desc: "Transparent pricing and flexible payment plans for all treatments.",
  },
  {
    icon: ShieldCheck,
    title: "Safe & Hygienic",
    desc: "Strict sterilization protocols ensuring an absolutely clean environment.",
  },
  {
    icon: HeartPulse,
    title: "Gentle Care",
    desc: "Advanced local anesthesia for a completely painless, anxiety-free visit.",
  },
  {
    icon: Cpu,
    title: "Advanced Tech",
    desc: "3D scanning and digital X-rays for highly precise, faster treatments.",
  },
  {
    icon: Clock,
    title: "Fast Booking",
    desc: "Convenient appointment times designed to fit into your busy lifestyle.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="mb-20">
          <SectionHeader
            label="Why Choose Us"
            title="Experience the BrightSmile Difference"
            subtitle="We combine world-class dental expertise with a patient-first approach to ensure your comfort, health, and confidence."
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
                    {feature.title}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    {feature.desc}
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
