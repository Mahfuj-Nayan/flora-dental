/* ===== components/home/WhyChooseUs.tsx ===== */

import { Link } from "@/i18n/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const features = [
  {
    title: "Gentle & Pain-Free",
    desc: "Modern local anaesthesia and sedation options ensure every procedure is comfortable.",
  },
  {
    title: "Technology-First Approach",
    desc: "Digital X-rays, laser dentistry, and CAD/CAM crowns for faster, more accurate treatment.",
  },
  {
    title: "Personalised Treatment Plans",
    desc: "No cookie-cutter plans. Every smile is unique and we treat it that way.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative">
              {/* Decorative frame */}
              <div className="absolute -top-4 -left-4 w-full h-full border-2 border-teal-200 dark:border-teal-800 rounded-3xl pointer-events-none" />
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800">
                <img
                  src="https://images.unsplash.com/photo-1609207823736-6c370db7dcdd?w=700&q=80"
                  alt="Dr. Nadia Rahman with patient"
                  className="w-full h-[420px] sm:h-[480px] object-cover"
                />
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-teal-100 dark:bg-teal-900/50 rounded-2xl -z-10" />
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-blue-100 dark:bg-blue-900/30 rounded-2xl -z-10" />
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            {/* Label */}
            <span className="section-label">
              <span className="w-6 h-px bg-teal-500" />
              Why Choose BrightSmile
              <span className="w-6 h-px bg-teal-500" />
            </span>

            {/* Title */}
            <h2 className="section-title mb-6">
              Dentistry That Feels Different
            </h2>

            {/* Description */}
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-8 text-base">
              We know dental visits can feel daunting. That&apos;s why
              everything at BrightSmile — from our gentle team to our
              state-of-the-art technology — is designed to put you at ease and
              deliver exceptional outcomes.
            </p>

            {/* Features */}
            <div className="space-y-5 mb-10">
              {features.map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="w-6 h-6 bg-teal-100 dark:bg-teal-900/50 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800 dark:text-white text-sm sm:text-base mb-1">
                      {item.title}
                    </p>
                    <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <Link href="/services" className="btn-primary inline-flex">
              Explore All Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
