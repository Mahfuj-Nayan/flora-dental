/* ===== components/home/StatsStrip.tsx ===== */

import { Users, Award, Smile, Shield } from "lucide-react";

const stats = [
  { icon: Users, value: "10,000+", label: "Happy Patients" },
  { icon: Award, value: "15+", label: "Years Experience" },
  { icon: Smile, value: "98%", label: "Satisfaction Rate" },
  { icon: Shield, value: "100%", label: "Sterilized & Safe" },
];

export default function StatsStrip() {
  return (
    <section className="bg-gradient-to-br from-banner-start via-banner-via to-banner-end py-12 sm:py-16 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-400/20 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-12">
          {stats.map(({ icon: Icon, value, label }, idx) => (
            <div
              key={label}
              className="text-center transform transition-transform duration-300 hover:scale-105"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="flex justify-center mb-3 sm:mb-4">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                </div>
              </div>
              <p
                className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-1"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {value}
              </p>
              <p className="text-teal-100 text-xs sm:text-sm font-medium">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
