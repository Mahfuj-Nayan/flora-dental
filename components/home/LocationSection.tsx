/* ===== components/home/LocationSection.tsx ===== */

import { Link } from "@/i18n/navigation";
import { MapPin, Phone, Clock, ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/data";
import SectionHeader from "@/components/SectionHeader";

const locationInfo = [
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
];

export default function LocationSection() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <SectionHeader
          label="Find Us"
          title="Visit Our Clinic"
          subtitle="Conveniently located in Uttara, Dhaka — easy to reach from all parts of the city."
        />

        {/* Content Grid */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
          {/* Info Cards */}
          <div className="space-y-4 lg:col-span-1">
            {locationInfo.map(({ icon: Icon, title, content, href, color }) => (
              <div
                key={title}
                className="card p-5 sm:p-6 flex gap-4 items-start hover:shadow-md transition-shadow"
              >
                <div
                  className={`w-11 h-11 bg-${color}-100 dark:bg-${color}-900/30 rounded-xl flex items-center justify-center flex-shrink-0`}
                >
                  <Icon
                    className={`w-5 h-5 text-${color}-600 dark:text-${color}-400`}
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold tracking-wider text-slate-500 dark:text-slate-400 uppercase mb-1.5">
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

            {/* CTA Button */}
            <Link
              href="/contact"
              className="btn-primary w-full justify-center mt-2"
            >
              Get Directions
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Map */}
          <div className="lg:col-span-2 rounded-2xl overflow-hidden shadow-xl border border-slate-100 dark:border-slate-800 h-[380px] sm:h-[420px]">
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
  );
}
