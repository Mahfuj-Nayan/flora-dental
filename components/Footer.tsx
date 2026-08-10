"use client";

import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { MapPin, Phone, Mail, Stethoscope, Clock, Globe } from "lucide-react";
import { siteConfig } from "@/lib/data";

const quickLinks = [
  { translationKey: "quickLinks.home", href: "/" },
  { translationKey: "quickLinks.services", href: "/services" },
  { translationKey: "quickLinks.priceList", href: "/pricing" },
  { translationKey: "quickLinks.contactUs", href: "/contact" },
  { translationKey: "quickLinks.bookAppointment", href: "/contact" },
];

const socialLinks = [
  { Icon: Globe, translationKey: "social.facebook" },
  { Icon: Globe, translationKey: "social.instagram" },
  { Icon: Globe, translationKey: "social.twitter" },
];

export default function Footer() {
  const t = useTranslations("Footer");
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-slate-300">
      {/* Top decorative border */}
      <div className="h-1 bg-primary-brand" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 group mb-5">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-cyan-700 rounded-xl flex items-center justify-center shadow-glow">
                <Stethoscope className="w-5 h-5 text-white" />
              </div>
              <div>
                <p
                  className="text-white font-bold text-lg leading-none"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {t("brand.title")}
                </p>
                <p className="text-[10px] tracking-widest text-primary-light uppercase">
                  {t("brand.subtitle")}
                </p>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-5">
              {t("brand.description")}
            </p>
            {/* Social Icons */}
            <div className="flex gap-3">
              {socialLinks.map(({ Icon, translationKey }) => (
                <a
                  key={translationKey}
                  href="#"
                  aria-label={t(translationKey)}
                  className="w-9 h-9 bg-slate-800 hover:bg-primary-brand rounded-lg flex items-center justify-center text-slate-400 hover:text-white transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-5">
              {t("headers.quickLinks")}
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.translationKey}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-primary-light text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-primary-light rounded-full group-hover:w-2 transition-all duration-200" />
                    {t(link.translationKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Working Hours */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-5">
              {t("headers.workingHours")}
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-slate-400">
                <Clock className="w-4 h-4 text-primary-light mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-slate-300">{t("workingHours.sunThu")}</p>
                  <p>{t("workingHours.sunThuTime")}</p>
                </div>
              </li>
              <li className="flex items-start gap-2 text-sm text-slate-400">
                <Clock className="w-4 h-4 text-primary-light mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-slate-300">{t("workingHours.friday")}</p>
                  <p>{t("workingHours.fridayTime")}</p>
                </div>
              </li>
              <li className="flex items-start gap-2 text-sm text-slate-400">
                <Clock className="w-4 h-4 text-primary-light mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-slate-300">{t("workingHours.saturday")}</p>
                  <p>{t("workingHours.saturdayTime")}</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-5">
              {t("headers.contact")}
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-slate-400">
                <MapPin className="w-4 h-4 text-primary-light mt-0.5 flex-shrink-0" />
                <span>{siteConfig.address}</span>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="flex items-center gap-3 text-sm text-slate-400 hover:text-primary-light transition-colors"
                >
                  <Phone className="w-4 h-4 text-primary-light flex-shrink-0" />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-3 text-sm text-slate-400 hover:text-primary-light transition-colors"
                >
                  <Mail className="w-4 h-4 text-primary-light flex-shrink-0" />
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            {t("bottomBar.copyright", { year: currentYear })}
          </p>
          <p className="text-slate-600 text-xs">{t("bottomBar.craftedWith")}</p>
        </div>
      </div>
    </footer>
  );
}
