// app/services/page.tsx

import Link from "next/link";
import {
  GraduationCap,
  ArrowRight,
  CheckCircle2,
  Smile,
  Sparkles,
  Activity,
  Shield,
  Heart,
  Zap,
  ScanLine,
  Camera,
  Cpu,
  Wind,
  Users,
} from "lucide-react";
import { doctor, services, technologies } from "@/lib/data";
import SectionHeader from "@/components/SectionHeader";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services — Our Dental Treatments & Technology",
  description:
    "BrightSmile Dental offers general dentistry, cosmetic dentistry, orthodontics, implants, and more — led by Dr. Nadia Rahman, FCPS.",
};

// Icon map for dynamic rendering
const iconMap: Record<string, React.ElementType> = {
  Smile,
  Sparkles,
  Activity,
  Shield,
  Heart,
  Zap,
  ScanLine,
  Camera,
  Cpu,
  Wind,
  Users,
};

const serviceColorMap: Record<string, string> = {
  teal: "bg-teal-100 dark:bg-teal-900/40 text-teal-600 dark:text-teal-400 border-teal-200 dark:border-teal-800",
  blue: "bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800",
  indigo:
    "bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-800",
  cyan: "bg-cyan-100 dark:bg-cyan-900/40 text-cyan-600 dark:text-cyan-400 border-cyan-200 dark:border-cyan-800",
  rose: "bg-rose-100 dark:bg-rose-900/40 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-800",
  amber:
    "bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800",
};

export default function ServicesPage() {
  return (
    <>
      {/* ════════════════════════════════════════════════
          PAGE HERO
      ════════════════════════════════════════════════ */}
      <section className="relative py-20 px-4 bg-gradient-to-br from-teal-50 via-white to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-teal-950/20 overflow-hidden">
        <div className="absolute inset-0 tooth-bg" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-200/20 dark:bg-teal-700/10 rounded-full blur-3xl" />
        <div className="relative max-w-4xl mx-auto text-center">
          <span className="section-label justify-center">
            <span className="w-6 h-px bg-teal-500" />
            What We Offer
            <span className="w-6 h-px bg-teal-500" />
          </span>
          <h1 className="section-title mb-5">
            Comprehensive Dental Care, Under One Roof
          </h1>
          <p className="section-subtitle">
            From routine check-ups to complete smile transformations — every
            service delivered with precision, compassion, and the latest
            technology.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Link href="/contact" className="btn-primary">
              Book Appointment <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/pricing" className="btn-secondary">
              View Price List
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          DOCTOR PROFILE
      ════════════════════════════════════════════════ */}
      <section className="section-padding bg-white dark:bg-slate-900">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <div className="relative order-2 lg:order-1">
              <div className="relative">
                {/* Decorative frame */}
                <div className="absolute -top-4 -left-4 w-full h-full border-2 border-teal-200 dark:border-teal-800 rounded-3xl" />
                <div className="rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    src={doctor.imageUrl}
                    alt={`${doctor.name} — Lead Dentist, BrightSmile Dental`}
                    className="w-full h-[520px] object-cover object-top"
                  />
                </div>
                {/* Stats badge */}
                <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-xl px-6 py-4 flex gap-6 whitespace-nowrap">
                  {[
                    { val: doctor.experience, label: "Experience" },
                    { val: doctor.patients, label: "Patients" },
                    { val: doctor.awards, label: "Won" },
                  ].map(({ val, label }) => (
                    <div key={label} className="text-center">
                      <p
                        className="text-lg font-bold text-teal-600 dark:text-teal-400"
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
            <div className="order-1 lg:order-2 lg:pt-0 pt-4">
              <span className="section-label">
                <span className="w-6 h-px bg-teal-500" />
                Meet Your Doctor
                <span className="w-6 h-px bg-teal-500" />
              </span>
              <h2 className="section-title mb-2">{doctor.name}</h2>
              <p className="text-teal-600 dark:text-teal-400 font-medium mb-1">
                {doctor.title}
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 italic">
                {doctor.role}
              </p>

              {doctor.bio.map((para, i) => (
                <p
                  key={i}
                  className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4 text-sm"
                >
                  {para}
                </p>
              ))}

              {/* Qualifications */}
              <div className="mt-6 bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-5 border border-slate-100 dark:border-slate-700">
                <div className="flex items-center gap-2 mb-4">
                  <GraduationCap className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                  <h3 className="font-semibold text-slate-800 dark:text-white text-sm tracking-wide">
                    Qualifications & Credentials
                  </h3>
                </div>
                <ul className="space-y-2">
                  {doctor.qualifications.map((q) => (
                    <li
                      key={q}
                      className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-teal-500 mt-0.5 flex-shrink-0" />
                      {q}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          AREAS OF EXPERTISE (SERVICES GRID)
      ════════════════════════════════════════════════ */}
      <section className="section-padding bg-slate-50 dark:bg-slate-950 tooth-bg">
        <div className="container-max">
          <SectionHeader
            label="Areas of Expertise"
            title="Treatments We Specialise In"
            subtitle="A full spectrum of dental treatments to address every need — from prevention to transformation."
          />

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, idx) => {
              const Icon = iconMap[service.icon] || Smile;
              const colorClass =
                serviceColorMap[service.color] || serviceColorMap.teal;
              return (
                <div
                  key={service.id}
                  className="card card-hover p-6 group"
                  style={{ animationDelay: `${idx * 0.08}s` }}
                >
                  {/* Icon */}
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 border ${colorClass} transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon className="w-7 h-7" />
                  </div>

                  <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-2 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                    {service.description}
                  </p>

                  {/* Arrow hint */}
                  <div className="mt-4 flex items-center gap-1 text-teal-600 dark:text-teal-400 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    Learn more <ArrowRight className="w-3 h-3" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          TECHNOLOGY & INSTRUMENTS
      ════════════════════════════════════════════════ */}
      <section className="section-padding bg-slate-900 dark:bg-slate-950 relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 tooth-bg opacity-30" />
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-teal-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-3xl" />

        <div className="relative container-max">
          <SectionHeader
            label="Our Technology"
            title="State-of-the-Art Instruments"
            subtitle="We invest in the latest dental technology because you deserve the most accurate, comfortable, and efficient treatment possible."
            light
          />

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {technologies.map((tech, idx) => {
              const Icon = iconMap[tech.icon] || Zap;
              return (
                <div
                  key={tech.id}
                  className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-500/40 rounded-2xl p-6 transition-all duration-300 group cursor-default"
                  style={{ animationDelay: `${idx * 0.07}s` }}
                >
                  <div className="w-12 h-12 bg-teal-500/20 group-hover:bg-teal-500/30 border border-teal-500/30 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:shadow-glow">
                    <Icon className="w-6 h-6 text-teal-400" />
                  </div>
                  <h3 className="text-white font-semibold mb-2 group-hover:text-teal-300 transition-colors">
                    {tech.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {tech.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <div className="mt-14 text-center">
            <p className="text-slate-400 mb-6">
              Questions about our technology or want to see it in person?
            </p>
            <Link href="/contact" className="btn-primary">
              Schedule a Tour <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          TREATMENT PROCESS
      ════════════════════════════════════════════════ */}
      <section className="section-padding bg-white dark:bg-slate-900">
        <div className="container-max">
          <SectionHeader
            label="Our Process"
            title="Your Journey to a Brighter Smile"
            subtitle="We've designed every step to be transparent, comfortable, and centred around you."
          />
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {/* Connector line */}
            <div className="absolute top-10 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-teal-200 via-teal-400 to-teal-200 dark:from-teal-900 dark:via-teal-600 dark:to-teal-900 hidden lg:block" />

            {[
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
            ].map(({ step, title, desc }) => (
              <div key={step} className="relative text-center">
                {/* Step number */}
                <div className="w-20 h-20 bg-gradient-to-br from-teal-500 to-teal-700 text-white rounded-full flex items-center justify-center mx-auto mb-5 shadow-glow relative z-10">
                  <span
                    className="text-xl font-bold"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {step}
                  </span>
                </div>
                <h3 className="font-semibold text-slate-800 dark:text-white mb-2">
                  {title}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
