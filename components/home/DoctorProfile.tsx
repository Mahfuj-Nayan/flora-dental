/* ===== components/home/DoctorProfile.tsx ===== */

import { Link } from "@/i18n/navigation";
import { ArrowRight, GraduationCap, Award, Stethoscope } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";

const credentials = [
  {
    icon: GraduationCap,
    title: "BDS, MDS in Orthodontics",
    desc: "Advanced degrees with honors from top-tier dental institutions.",
  },
  {
    icon: Award,
    title: "15+ Years of Experience",
    desc: "Award-winning practitioner with over 10,000 successful smile transformations.",
  },
  {
    icon: Stethoscope,
    title: "Advanced Certifications",
    desc: "Certified in modern Laser Dentistry and Invisalign clear aligners.",
  },
];

export default function DoctorProfile() {
  return (
    <section className="py-12 sm:py-16 lg:py-20  bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Changed to a 12-column grid for precise width control */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Image Section - Now spans 5 columns out of 12 */}
          <div className="relative order-2 lg:order-1 lg:col-span-5 w-full max-w-lg lg:max-w-none mx-auto pt-6 sm:pt-10 lg:pt-0 pr-6 pb-6 sm:pr-10 sm:pb-10 group">
            {/* Main Image Container */}
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl ring-1 ring-slate-900/5 dark:ring-white/10 bg-slate-100 dark:bg-slate-800 z-10">
              <img
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=700&q=80"
                alt="Portrait of Dr. Nadia Rahman"
                className="w-full h-[400px] sm:h-[480px] lg:h-[520px] object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              {/* Subtle inner shadow/gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>

            {/* Decorative Offset Frame 1 (Inner Line) */}
            <div className="absolute bottom-3 right-3 sm:bottom-5 sm:right-5 w-[85%] h-[85%] border-b-[3px] border-r-[3px] border-primary-brand/80 dark:border-primary-brand/70 rounded-br-xl sm:rounded-br-2xl z-0 transition-transform duration-500 group-hover:translate-x-1 group-hover:translate-y-1" />

            {/* Decorative Offset Frame 2 (Outer Line) */}
            <div className="absolute bottom-0 right-0 w-[70%] h-[70%] border-b-[3px] border-r-[3px] border-primary-brand/40 dark:border-primary-brand/30 rounded-br-xl sm:rounded-br-2xl z-0 transition-transform duration-500 group-hover:translate-x-2 group-hover:translate-y-2 delay-75" />

            {/* Optional subtle accent block */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary-brand/10 dark:bg-primary-brand/5 rounded-2xl -z-10" />
          </div>

          {/* Content Section - Now spans 7 columns out of 12 */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <div className="mb-10">
              <SectionHeader
                label="Meet Our Lead Dentist"
                title="Dr. Nadia Rahman"
                subtitle="With a passion for painless dentistry and a keen eye for aesthetics, Dr. Rahman is dedicated to providing personalized care. Her philosophy bridges state-of-the-art dental technology with a warm, empathetic approach to ensure every patient feels completely at home."
                centered={false}
              />
            </div>

            {/* Credentials List */}
            <div className="space-y-6 mb-10">
              {credentials.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex gap-4 group">
                    <div className="w-12 h-12 bg-slate-50 dark:bg-slate-800/50 group-hover:bg-teal-50 dark:group-hover:bg-teal-900/30 transition-colors rounded-2xl flex items-center justify-center flex-shrink-0 mt-0.5 border border-slate-100 dark:border-slate-800 group-hover:border-teal-100 dark:group-hover:border-teal-800">
                      <Icon className="w-5 h-5 text-primary-brand transition-colors" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800 dark:text-white text-base mb-1">
                        {item.title}
                      </p>
                      <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
