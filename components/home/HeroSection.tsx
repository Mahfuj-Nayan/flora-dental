/* ===== components/home/HeroSection.tsx ===== */

import { Link } from "@/i18n/navigation";
import { ArrowRight, ChevronRight, Star, Clock, Users } from "lucide-react";
import { CheckCircle2 } from "lucide-react";

const trustPoints = [
  "Pain-free procedures with modern anaesthesia",
  "Certified sterilization & infection control",
  "15+ years of trusted dental expertise",
  "Flexible payment & EMI options available",
];

export default function HeroSection() {
  return (
    <section className=" relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-teal-50 via-slate-50 to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-teal-950/30" />

      {/* Decorative blobs */}
      <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-teal-400/10 dark:bg-teal-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-400/10 dark:bg-blue-700/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 lg:pt-12 pb-12 sm:pb-16 lg:pb-20 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left Content */}
        <div>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-teal-50 dark:bg-teal-900/40 border border-teal-200 dark:border-teal-700/50 text-teal-700 dark:text-teal-300 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide mb-6 sm:mb-8 animate-on-load">
            <span className="w-2 h-2 bg-teal-500 rounded-full animate-pulse-slow" />
            Now Accepting New Patients
          </div>

          {/* Main Heading */}
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl leading-[1.1] text-slate-900 dark:text-white mb-6 sm:mb-8 animate-on-load stagger-1"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Where Every <span className="gradient-text">Smile</span> Tells a
            Story
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 leading-relaxed mb-8 sm:mb-10 max-w-xl animate-on-load stagger-2">
            Experience compassionate, world-class dental care at Dhaka&apos;s
            most trusted clinic. Led by Dr. Nadia Rahman — 15 years of
            transforming smiles, one patient at a time.
          </p>

          {/* Trust Points */}
          <ul className="space-y-2.5 mb-10 sm:mb-12 animate-on-load stagger-3">
            {trustPoints.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-slate-700 dark:text-slate-300 text-sm"
              >
                <CheckCircle2 className="w-5 h-5 text-teal-500 flex-shrink-0 mt-0.5" />
                {point}
              </li>
            ))}
          </ul>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 animate-on-load stagger-4 mb-10 sm:mb-12">
            <Link
              href="/contact"
              className="btn-primary justify-center sm:justify-start"
            >
              Book Appointment
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/services"
              className="btn-secondary justify-center sm:justify-start"
            >
              Our Services
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Rating Badge */}
          <div className="flex items-center gap-3 animate-on-load stagger-5">
            <div className="flex -space-x-2">
              {["FB", "RI", "SC", "TH"].map((initials) => (
                <div
                  key={initials}
                  className="w-9 h-9 bg-gradient-to-br from-teal-400 to-teal-600 text-white text-xs font-bold rounded-full border-2 border-white dark:border-slate-900 flex items-center justify-center"
                >
                  {initials}
                </div>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 star-filled" />
                  ))}
                </div>
                <span className="text-sm font-semibold text-slate-800 dark:text-white">
                  5.0
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                from 10,000+ happy patients
              </p>
            </div>
          </div>
        </div>

        {/* Right — Hero Image Card */}
        <div className="relative animate-on-load stagger-2 hidden lg:block">
          {/* Main image card */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/50 dark:border-slate-700/50">
            <img
              src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=700&q=80"
              alt="Modern dental clinic interior"
              className="w-full h-[520px] object-cover"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent" />
          </div>

          {/* Floating card 1 — Hours */}
          <div className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-4 border border-slate-100 dark:border-slate-800 flex items-center gap-3 animate-float">
            <div className="w-10 h-10 bg-teal-100 dark:bg-teal-900/50 rounded-xl flex items-center justify-center flex-shrink-0">
              <Clock className="w-5 h-5 text-teal-600 dark:text-teal-400" />
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Open Today
              </p>
              <p className="text-sm font-semibold text-slate-800 dark:text-white">
                9 AM – 8 PM
              </p>
            </div>
          </div>

          {/* Floating card 2 — Rating */}
          <div
            className="absolute -top-4 -right-4 bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-4 border border-slate-100 dark:border-slate-800 animate-float"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="flex items-center gap-1 mb-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 star-filled" />
              ))}
            </div>
            <p className="text-xs font-bold text-slate-800 dark:text-white">
              Award-Winning Care
            </p>
            <p className="text-[10px] text-slate-400">
              Dhaka Dental Excellence 2023
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
