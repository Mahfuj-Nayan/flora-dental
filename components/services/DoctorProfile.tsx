/* ===== components/services/DoctorProfile.tsx ===== */

import { GraduationCap, CheckCircle2, Star } from "lucide-react";
import { doctor } from "@/lib/data";

export default function DoctorProfile() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative">
              {/* Decorative frame */}
              <div className="absolute -top-4 -left-4 w-full h-full border-2 border-teal-200 dark:border-teal-800 rounded-3xl pointer-events-none" />

              {/* Image container */}
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800">
                <img
                  src={doctor.imageUrl}
                  alt={`${doctor.name} — Lead Dentist, Flora Advanced Dental`}
                  className="w-full h-[480px] sm:h-[520px] object-cover object-top"
                />
              </div>

              {/* Stats badge */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-xl px-4 sm:px-6 py-4 flex gap-4 sm:gap-6 whitespace-nowrap">
                {[
                  { val: doctor.experience, label: "Experience" },
                  { val: doctor.patients, label: "Patients" },
                  { val: doctor.awards, label: "Awards" },
                ].map(({ val, label }) => (
                  <div key={label} className="text-center">
                    <p
                      className="text-base sm:text-lg font-bold text-teal-600 dark:text-teal-400"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {val}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2 pt-8 lg:pt-0">
            {/* Label */}
            <span className="section-label">
              <span className="w-6 h-px bg-teal-500" />
              Meet Your Doctor
              <span className="w-6 h-px bg-teal-500" />
            </span>

            {/* Name */}
            <h2 className="section-title mb-2">{doctor.name}</h2>

            {/* Title & Role */}
            <p className="text-teal-600 dark:text-teal-400 font-medium text-sm sm:text-base mb-1">
              {doctor.title}
            </p>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-6 sm:mb-8 italic">
              {doctor.role}
            </p>

            {/* Bio */}
            <div className="space-y-4 mb-8">
              {doctor.bio.map((para, i) => (
                <p
                  key={i}
                  className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm sm:text-base"
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Qualifications Card */}
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-100 dark:border-slate-700">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-5 h-5 sm:w-6 sm:h-6 bg-teal-100 dark:bg-teal-900/40 rounded-lg flex items-center justify-center">
                  <GraduationCap className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                </div>
                <h3 className="font-semibold text-slate-800 dark:text-white text-sm tracking-wide">
                  Qualifications & Credentials
                </h3>
              </div>

              <ul className="space-y-3">
                {doctor.qualifications.map((q) => (
                  <li
                    key={q}
                    className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-teal-500 mt-0.5 flex-shrink-0" />
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
