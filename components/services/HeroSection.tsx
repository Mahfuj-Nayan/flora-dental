import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "../ui/button";
import { useTranslations } from "next-intl";

export default function ServicesHeroSection() {
  const t = useTranslations("Services.Hero");

  return (
    <section className="relative py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-background text-white overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      >
        <source src="/services/Dental-Implants.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay for Text Legibility */}
      <div className="absolute inset-0 bg-slate-950/40 dark:bg-slate-950/60 backdrop-blur-[2px]" />

      {/* Decorative pattern overlay */}
      <div className="absolute inset-0 tooth-bg opacity-10 pointer-events-none" />

      {/* Content */}
      <div className="relative max-w-4xl mx-auto text-center z-10">
        {/* Label */}
        <span className="section-label justify-center text-primary-light">
          <span className="w-6 h-px bg-primary-light" />
          {t("label")}
          <span className="w-6 h-px bg-primary-light" />
        </span>

        {/* Heading */}
        <h1 className="section-title mb-6 sm:mb-8 text-white">{t("title")}</h1>

        {/* Description */}
        <p className="section-subtitle mb-8 sm:mb-10 text-slate-200">
          {t("subtitle")}
        </p>

        {/* CTA Button */}
        <div className="flex justify-center">
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ variant: "btn-primary", size: "pill" }),
              "group justify-center gap-2 shadow-lg hover:shadow-teal-500/20",
            )}
          >
            {t("button")}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
