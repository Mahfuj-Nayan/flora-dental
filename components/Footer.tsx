// components/Footer.tsx

import { Link } from "@/i18n/navigation";
import { MapPin, Phone, Mail, Stethoscope, Clock, Globe } from "lucide-react";
import { siteConfig } from "@/lib/data";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Price List", href: "/pricing" },
  { label: "Contact Us", href: "/contact" },
  { label: "Book Appointment", href: "/contact" },
];

export default function Footer() {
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
                  BrightSmile
                </p>
                <p className="text-[10px] tracking-widest text-teal-400 uppercase">
                  Dental
                </p>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-5">
              Transforming smiles across Dhaka since 2010. We believe every
              patient deserves gentle, expert, and compassionate dental care.
            </p>
            {/* Social Icons */}
            <div className="flex gap-3">
              {[
                { Icon: Globe, label: "Facebook" },
                { Icon: Globe, label: "Instagram" },
                { Icon: Globe, label: "Twitter" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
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
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-primary-light text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-primary-light rounded-full group-hover:w-2 transition-all duration-200" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Working Hours */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-5">
              Working Hours
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-slate-400">
                <Clock className="w-4 h-4 text-primary-light mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-slate-300">Sun – Thu</p>
                  <p>9:00 AM – 8:00 PM</p>
                </div>
              </li>
              <li className="flex items-start gap-2 text-sm text-slate-400">
                <Clock className="w-4 h-4 text-primary-light mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-slate-300">Friday</p>
                  <p>3:00 PM – 8:00 PM</p>
                </div>
              </li>
              <li className="flex items-start gap-2 text-sm text-slate-400">
                <Clock className="w-4 h-4 text-primary-light mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-slate-300">Saturday</p>
                  <p>9:00 AM – 6:00 PM</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-5">
              Contact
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
            © {currentYear} BrightSmile Dental. All rights reserved.
          </p>
          <p className="text-slate-600 text-xs">
            Crafted with ❤️ for healthier smiles in Dhaka
          </p>
        </div>
      </div>
    </footer>
  );
}
