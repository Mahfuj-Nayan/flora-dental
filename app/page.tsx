// app/page.tsx

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Star,
  MapPin,
  Phone,
  Clock,
  ChevronRight,
  Award,
  Users,
  Smile,
  Shield,
} from "lucide-react";
import { reviews, siteConfig } from "@/lib/data";
import StarRating from "@/components/StarRating";
import SectionHeader from "@/components/SectionHeader";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "BrightSmile Dental — World-Class Dental Care in Dhaka",
  description:
    "Experience gentle, expert dental care at BrightSmile Dental, Uttara, Dhaka. Cosmetic dentistry, orthodontics, implants, and more. Book your appointment today.",
};

const trustPoints = [
  "Pain-free procedures with modern anaesthesia",
  "Certified sterilization & infection control",
  "15+ years of trusted dental expertise",
  "Flexible payment & EMI options available",
];

const stats = [
  { icon: Users, value: "10,000+", label: "Happy Patients" },
  { icon: Award, value: "15+", label: "Years Experience" },
  { icon: Smile, value: "98%", label: "Satisfaction Rate" },
  { icon: Shield, value: "100%", label: "Sterilized & Safe" },
];

export default function HomePage() {
  return (
    <>
      {/* ════════════════════════════════════════════════
          HERO SECTION
      ════════════════════════════════════════════════ */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden tooth-bg">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-teal-50 via-slate-50 to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-teal-950/30" />

        {/* Decorative blobs */}
        <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-teal-400/10 dark:bg-teal-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-400/10 dark:bg-blue-700/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-teal-50 dark:bg-teal-900/40 border border-teal-200 dark:border-teal-700/50 text-teal-700 dark:text-teal-300 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide mb-8 animate-on-load">
              <span className="w-2 h-2 bg-teal-500 rounded-full animate-pulse-slow" />
              Now Accepting New Patients
            </div>

            <h1
              className="text-5xl sm:text-6xl lg:text-7xl leading-[1.1] text-slate-900 dark:text-white mb-6 animate-on-load stagger-1"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Where Every <span className="gradient-text">Smile</span> Tells a
              Story
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 leading-relaxed mb-8 max-w-xl animate-on-load stagger-2">
              Experience compassionate, world-class dental care at Dhaka&apos;s
              most trusted clinic. Led by Dr. Nadia Rahman — 15 years of
              transforming smiles, one patient at a time.
            </p>

            {/* Trust points */}
            <ul className="space-y-2.5 mb-10 animate-on-load stagger-3">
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
            <div className="flex flex-wrap gap-4 animate-on-load stagger-4">
              <Link href="/contact" className="btn-primary">
                Book Appointment
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/services" className="btn-secondary">
                Our Services
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Rating Badge */}
            <div className="mt-8 flex items-center gap-3 animate-on-load stagger-5">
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
                  <div className="flex">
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

          {/* Right — Hero Image / Illustration Card */}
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

            {/* Floating card 1 — Next Appointment */}
            <div className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-4 border border-slate-100 dark:border-slate-800 flex items-center gap-3">
              <div className="w-10 h-10 bg-teal-100 dark:bg-teal-900/50 rounded-xl flex items-center justify-center">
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
            <div className="absolute -top-4 -right-4 bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-4 border border-slate-100 dark:border-slate-800">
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

      {/* ════════════════════════════════════════════════
          STATS STRIP
      ════════════════════════════════════════════════ */}
      <section className="bg-teal-600 dark:bg-teal-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="text-center">
                <div className="flex justify-center mb-3">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                <p
                  className="text-3xl font-bold text-white"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {value}
                </p>
                <p className="text-teal-100 text-sm mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          WHY CHOOSE US
      ════════════════════════════════════════════════ */}
      <section className="section-padding bg-white dark:bg-slate-900">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1609207823736-6c370db7dcdd?w=700&q=80"
                  alt="Dr. Nadia Rahman with patient"
                  className="w-full h-[440px] object-cover"
                />
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-teal-100 dark:bg-teal-900/50 rounded-2xl -z-10" />
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-blue-100 dark:bg-blue-900/30 rounded-2xl -z-10" />
            </div>
            <div>
              <span className="section-label">
                <span className="w-6 h-px bg-teal-500" />
                Why Choose BrightSmile
                <span className="w-6 h-px bg-teal-500" />
              </span>
              <h2 className="section-title mb-6">
                Dentistry That Feels Different
              </h2>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
                We know dental visits can feel daunting. That&apos;s why
                everything at BrightSmile — from our gentle team to our
                state-of-the-art technology — is designed to put you at ease and
                deliver exceptional outcomes.
              </p>
              <div className="space-y-5">
                {[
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
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="w-6 h-6 bg-teal-100 dark:bg-teal-900/50 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800 dark:text-white">
                        {item.title}
                      </p>
                      <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <Link href="/services" className="btn-primary mt-8 inline-flex">
                Explore All Services
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          PATIENT REVIEWS SECTION
      ════════════════════════════════════════════════ */}
      <section className="section-padding bg-slate-50 dark:bg-slate-950 tooth-bg">
        <div className="container-max">
          <SectionHeader
            label="Patient Testimonials"
            title="Smiles That Speak for Themselves"
            subtitle="Don't just take our word for it — hear from the thousands of patients whose lives we've touched."
          />

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review, idx) => (
              <div
                key={review.id}
                className={`card card-hover p-6 cursor-default ${
                  idx === 0 ? "lg:col-span-1 md:row-span-1" : ""
                }`}
              >
                {/* Quote icon */}
                <div className="text-5xl font-serif text-teal-200 dark:text-teal-800 leading-none mb-3 select-none">
                  &ldquo;
                </div>

                <StarRating rating={review.rating} />

                <p className="mt-4 mb-6 text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                  {review.text}
                </p>

                <div className="flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-teal-600 text-white text-xs font-bold rounded-full flex items-center justify-center flex-shrink-0">
                      {review.avatar}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800 dark:text-white">
                        {review.name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {review.role}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs text-slate-400 dark:text-slate-500">
                    {review.date}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Google rating footer */}
          <div className="mt-10 text-center">
            <div className="inline-flex items-center gap-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-full px-6 py-3 shadow-card">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 star-filled" />
                ))}
              </div>
              <span className="text-sm text-slate-600 dark:text-slate-400">
                <strong className="text-slate-900 dark:text-white">
                  4.9/5
                </strong>{" "}
                average rating from{" "}
                <strong className="text-slate-900 dark:text-white">
                  10,000+
                </strong>{" "}
                verified patients
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          LOCATION / MAP SECTION
      ════════════════════════════════════════════════ */}
      <section className="section-padding bg-white dark:bg-slate-900">
        <div className="container-max">
          <SectionHeader
            label="Find Us"
            title="Visit Our Clinic"
            subtitle="Conveniently located in Uttara, Dhaka — easy to reach from all parts of the city."
          />

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Info Cards */}
            <div className="space-y-4 lg:col-span-1">
              {[
                {
                  icon: MapPin,
                  title: "Our Address",
                  content: siteConfig.address,
                  color: "teal",
                },
                {
                  icon: Phone,
                  title: "Phone & WhatsApp",
                  content: siteConfig.phone,
                  href: `tel:${siteConfig.phone}`,
                  color: "blue",
                },
                {
                  icon: Clock,
                  title: "Working Hours",
                  content: "Sun–Thu: 9AM–8PM\nFri: 3PM–8PM\nSat: 9AM–6PM",
                  color: "indigo",
                },
              ].map(({ icon: Icon, title, content, href, color }) => (
                <div key={title} className="card p-5 flex gap-4 items-start">
                  <div
                    className={`w-11 h-11 bg-${color}-100 dark:bg-${color}-900/30 rounded-xl flex items-center justify-center flex-shrink-0`}
                  >
                    <Icon
                      className={`w-5 h-5 text-${color}-600 dark:text-${color}-400`}
                    />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-slate-500 dark:text-slate-400 uppercase mb-1">
                      {title}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        className="text-sm text-slate-700 dark:text-slate-200 hover:text-teal-600 dark:hover:text-teal-400 transition-colors font-medium"
                      >
                        {content}
                      </a>
                    ) : (
                      <p className="text-sm text-slate-700 dark:text-slate-200 whitespace-pre-line">
                        {content}
                      </p>
                    )}
                  </div>
                </div>
              ))}

              <Link
                href="/contact"
                className="btn-primary w-full justify-center"
              >
                Get Directions
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Map */}
            <div className="lg:col-span-2 rounded-2xl overflow-hidden shadow-xl border border-slate-100 dark:border-slate-800 h-[420px]">
              <iframe
                src={siteConfig.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="BrightSmile Dental Location"
                className="map-frame"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          CTA BANNER
      ════════════════════════════════════════════════ */}
      <section className="py-20 px-4 bg-gradient-to-br from-teal-600 to-teal-800 dark:from-teal-800 dark:to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 tooth-bg opacity-30" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-400/20 rounded-full blur-3xl" />
        <div className="relative max-w-3xl mx-auto text-center">
          <h2
            className="text-4xl sm:text-5xl text-white mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Ready for Your Brightest Smile?
          </h2>
          <p className="text-teal-100 text-lg mb-8 leading-relaxed">
            Book your consultation today and take the first step toward the
            confident, healthy smile you deserve.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-teal-700 font-semibold rounded-full shadow-xl hover:bg-teal-50 transition-all duration-300 hover:-translate-y-0.5"
          >
            Book Your Free Consultation
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
