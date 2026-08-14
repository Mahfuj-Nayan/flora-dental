/* ===== components/contact/ContactInfo.tsx ===== */

import { Link } from "@/i18n/navigation";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { siteConfig } from "@/lib/data";
import { cn } from "@/lib/utils";
import { buttonVariants } from "../ui/button";

const hours = [
  { day: "Sunday – Thursday", time: "9:00 AM – 8:00 PM" },
  { day: "Friday", time: "3:00 PM – 8:00 PM" },
  { day: "Saturday", time: "9:00 AM – 6:00 PM" },
];

const contactData = [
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

export default function ContactInfo() {
  return (
    <div className="space-y-6">
      {/* Contact Cards */}
      {contactData.map(({ icon: Icon, label, value, href, color }) => (
        <div
          key={label}
          className="card p-6 flex gap-4 items-start hover:shadow-md transition-shadow"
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
              className="text-sm text-slate-700 dark:text-slate-200 hover:text-teal-600 dark:hover:text-teal-400 transition-colors break-words font-medium"
            >
              {value}
            </a>
          </div>
        </div>
      ))}

      {/* Working Hours Card */}
      <div className="card p-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
            <Clock className="w-5 h-5 text-amber-600 dark:text-amber-400" />
          </div>
          <p className="text-xs font-semibold tracking-wider text-slate-500 dark:text-slate-400 uppercase">
            Working Hours
          </p>
        </div>

        {/* Hours List */}
        <div className="space-y-3 ml-0">
          {hours.map(({ day, time }) => (
            <div
              key={day}
              className="flex items-center justify-between text-sm gap-2"
            >
              <span className="text-slate-600 dark:text-slate-400">{day}</span>
              <span className="font-medium text-slate-800 dark:text-white text-right">
                {time}
              </span>
            </div>
          ))}
        </div>

        {/* Open Indicator */}
        <div className="mt-5 pt-5 border-t border-slate-100 dark:border-slate-700 flex items-center gap-2">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-xs text-green-600 dark:text-green-400 font-medium">
            We are open now — walk-ins welcome!
          </span>
        </div>
      </div>

      {/* Quick Action Buttons */}
      <div className="grid grid-cols-2 gap-3">
        <Link
          href={`tel:${siteConfig.phone}`}
          className={cn(
            buttonVariants({ variant: "outline-custom", size: "pill" }),
            "text-sm py-3 px-4 justify-center gap-2",
          )}
        >
          <Phone className="w-4 h-4 " />
          Call Now
        </Link>
        <Link
          href={`mailto:${siteConfig.email}`}
          className={cn(
            buttonVariants({ variant: "outline-custom", size: "pill" }),
            "text-sm py-3 px-4 justify-center gap-2",
          )}
        >
          <Mail className="w-4 h-4" />
          Email Us
        </Link>
      </div>
    </div>
  );
}
