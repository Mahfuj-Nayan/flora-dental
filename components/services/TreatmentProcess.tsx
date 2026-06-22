/* ===== components/services/TreatmentProcess.tsx ===== */

import SectionHeader from "@/components/SectionHeader";

const steps = [
  {
    step: "01",
    title: "Book Appointment",
    desc: "Choose a convenient slot online or call us directly — same-day bookings available.",
  },
  {
    step: "02",
    title: "Initial Consultation",
    desc: "Comprehensive oral exam with digital X-rays and a thorough discussion of your goals.",
  },
  {
    step: "03",
    title: "Custom Treatment Plan",
    desc: "Receive a detailed, transparent plan with clear timeline and pricing — no surprises.",
  },
  {
    step: "04",
    title: "Smile Transformation",
    desc: "Undergo treatment with our gentle team and enjoy your confident, healthy new smile.",
  },
];

export default function TreatmentProcess() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <SectionHeader
          label="Our Process"
          title="Your Journey to a Brighter Smile"
          subtitle="We've designed every step to be transparent, comfortable, and centred around you."
        />

        {/* Steps Grid */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 relative">
          {/* Connector Line - Desktop Only */}
          <div className="absolute top-12 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-teal-200 via-teal-400 to-teal-200 dark:from-teal-900 dark:via-teal-600 dark:to-teal-900 hidden lg:block" />

          {/* Steps */}
          {steps.map(({ step, title, desc }, idx) => (
            <div
              key={step}
              className="relative text-center"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              {/* Step number circle */}
              <div className="w-20 h-20 bg-gradient-to-br from-teal-500 to-teal-700 text-white rounded-full flex items-center justify-center mx-auto mb-5 sm:mb-6 shadow-glow relative z-10 group-hover:scale-110 transition-transform">
                <span
                  className="text-lg sm:text-xl font-bold"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {step}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-semibold text-slate-800 dark:text-white mb-2 sm:mb-3 text-base sm:text-lg">
                {title}
              </h3>

              {/* Description */}
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
