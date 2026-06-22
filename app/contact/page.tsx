// app/contact/page.tsx

"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  MessageSquare,
  AlertCircle,
} from "lucide-react";
import { siteConfig } from "@/lib/data";

const contactInfo = [
  {
    icon: MapPin,
    label: "Address",
    value: siteConfig.address,
    href: "https://maps.google.com",
    color: "teal",
  },
  {
    icon: Phone,
    label: "Phone & WhatsApp",
    value: siteConfig.phone,
    href: `tel:${siteConfig.phone}`,
    color: "blue",
  },
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    color: "indigo",
  },
];

const hours = [
  { day: "Sunday – Thursday", time: "9:00 AM – 8:00 PM", active: true },
  { day: "Friday", time: "3:00 PM – 8:00 PM", active: true },
  { day: "Saturday", time: "9:00 AM – 6:00 PM", active: true },
];

type FormState = "idle" | "submitting" | "success" | "error";

export default function ContactPage() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormState("submitting");
    // Simulate an API call
    await new Promise((res) => setTimeout(res, 1500));
    setFormState("success");
    setForm({ name: "", email: "", phone: "", service: "", message: "" });
  };

  return (
    <>
      {/* ════════════════════════════════════════════════
          PAGE HERO
      ════════════════════════════════════════════════ */}
      <section className="relative py-20 px-4 bg-gradient-to-br from-teal-50 via-white to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-teal-950/20 overflow-hidden">
        <div className="absolute inset-0 tooth-bg" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-teal-200/20 dark:bg-teal-700/10 rounded-full blur-3xl" />
        <div className="relative max-w-3xl mx-auto text-center">
          <span className="section-label justify-center">
            <span className="w-6 h-px bg-teal-500" />
            Get In Touch
            <span className="w-6 h-px bg-teal-500" />
          </span>
          <h1 className="section-title mb-5">Book Your Appointment Today</h1>
          <p className="section-subtitle">
            Have questions or ready to schedule? We are here to help — reach out
            via the form below, call us, or visit our clinic in Uttara.
          </p>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          CONTACT CONTENT
      ════════════════════════════════════════════════ */}
      <section className="section-padding bg-white dark:bg-slate-900">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* ─── Left: Info ─────────────────────────── */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact Cards */}
              {contactInfo.map(({ icon: Icon, label, value, href, color }) => (
                <div
                  key={label}
                  className="card p-5 flex gap-4 items-start card-hover"
                >
                  <div
                    className={`w-12 h-12 bg-${color}-100 dark:bg-${color}-900/30 rounded-xl flex items-center justify-center flex-shrink-0`}
                  >
                    <Icon
                      className={`w-5 h-5 text-${color}-600 dark:text-${color}-400`}
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-wider text-slate-500 dark:text-slate-400 uppercase mb-1.5">
                      {label}
                    </p>
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="text-sm text-slate-700 dark:text-slate-200 hover:text-teal-600 dark:hover:text-teal-400 transition-colors break-words"
                    >
                      {value}
                    </a>
                  </div>
                </div>
              ))}

              {/* Working Hours */}
              <div className="card p-5">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-slate-500 dark:text-slate-400 uppercase">
                      Working Hours
                    </p>
                  </div>
                </div>
                <div className="space-y-2.5 pl-1">
                  {hours.map(({ day, time }) => (
                    <div
                      key={day}
                      className="flex items-center justify-between text-sm gap-2"
                    >
                      <span className="text-slate-600 dark:text-slate-400">
                        {day}
                      </span>
                      <span className="font-medium text-slate-800 dark:text-white text-right">
                        {time}
                      </span>
                    </div>
                  ))}
                </div>
                {/* Open indicator */}
                <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700 flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-xs text-green-600 dark:text-green-400 font-medium">
                    We are open now — walk-ins welcome!
                  </span>
                </div>
              </div>

              {/* Quick actions */}
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="btn-secondary text-sm py-2.5 px-4 justify-center"
                >
                  <Phone className="w-4 h-4" />
                  Call Now
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="btn-primary text-sm py-2.5 px-4 justify-center"
                >
                  <Mail className="w-4 h-4" />
                  Email Us
                </a>
              </div>
            </div>

            {/* ─── Right: Contact Form ─────────────────── */}
            <div className="lg:col-span-3">
              <div className="card p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-teal-100 dark:bg-teal-900/40 rounded-xl flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                  </div>
                  <div>
                    <h2
                      className="text-xl font-semibold text-slate-800 dark:text-white"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      Send Us a Message
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      We respond within 2 working hours
                    </p>
                  </div>
                </div>

                {/* Success State */}
                {formState === "success" && (
                  <div className="mb-6 p-5 bg-teal-50 dark:bg-teal-900/30 border border-teal-200 dark:border-teal-700 rounded-xl flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-teal-600 dark:text-teal-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-teal-700 dark:text-teal-300">
                        Message sent successfully!
                      </p>
                      <p className="text-sm text-teal-600/80 dark:text-teal-400/80 mt-0.5">
                        Our team will get back to you within 2 working hours. We
                        look forward to helping you!
                      </p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name & Email row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-2">
                        Full Name <span className="text-teal-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="e.g. Fatema Begum"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-400 transition-all duration-200"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-2">
                        Email Address <span className="text-teal-500">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-400 transition-all duration-200"
                      />
                    </div>
                  </div>

                  {/* Phone & Service row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-2">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+880 1XXXXXXXXX"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-400 transition-all duration-200"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-2">
                        Service Interested In
                      </label>
                      <select
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-700 dark:text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-400 transition-all duration-200 appearance-none cursor-pointer"
                      >
                        <option value="">Select a service...</option>
                        <option>General Consultation</option>
                        <option>Teeth Whitening</option>
                        <option>Orthodontics / Braces</option>
                        <option>Dental Implants</option>
                        <option>Root Canal Treatment</option>
                        <option>Cosmetic Dentistry</option>
                        <option>Pediatric Dentistry</option>
                        <option>Emergency Care</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-2">
                      Your Message <span className="text-teal-500">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Tell us about your dental concerns, preferred appointment times, or any questions you have..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-400 transition-all duration-200 resize-none"
                    />
                  </div>

                  {/* Privacy note */}
                  <p className="text-xs text-slate-400 dark:text-slate-500 flex items-start gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                    Your information is kept strictly confidential and will
                    never be shared. Read our Privacy Policy.
                  </p>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={formState === "submitting"}
                    className="btn-primary w-full justify-center disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                  >
                    {formState === "submitting" ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending Message...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          FULL-WIDTH MAP SECTION
      ════════════════════════════════════════════════ */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900">
        <div className="container-max">
          <div className="text-center mb-8">
            <span className="section-label justify-center">
              <span className="w-6 h-px bg-teal-500" />
              Find Us
              <span className="w-6 h-px bg-teal-500" />
            </span>
            <h2 className="section-title">Our Location</h2>
            <p className="section-subtitle">
              Located in the heart of Uttara, Dhaka. Easily accessible by bus,
              CNG, and Uber/Pathao.
            </p>
          </div>

          {/* Map container */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800 h-[480px]">
            <iframe
              src={siteConfig.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="BrightSmile Dental — Uttara, Dhaka Map"
              className="map-frame"
            />

            {/* Overlay info card */}
            <div className="absolute bottom-6 left-6 bg-white dark:bg-slate-900 rounded-2xl shadow-xl p-4 border border-slate-100 dark:border-slate-800 max-w-xs">
              <p className="font-semibold text-slate-800 dark:text-white text-sm mb-1">
                🏥 BrightSmile Dental
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {siteConfig.address}
              </p>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-teal-600 dark:text-teal-400 text-xs font-medium mt-2 hover:underline"
              >
                Open in Google Maps →
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
