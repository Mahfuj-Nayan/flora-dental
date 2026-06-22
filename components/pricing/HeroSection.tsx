/* ===== components/pricing/HeroSection.tsx ===== */

export default function PricingHeroSection() {
  return (
    <section className="relative py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-teal-50 via-white to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-teal-950/20 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 tooth-bg" />

      {/* Decorative blob */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-teal-200/20 dark:bg-teal-700/10 rounded-full blur-3xl pointer-events-none" />

      {/* Content */}
      <div className="relative max-w-3xl mx-auto text-center">
        {/* Label */}
        <span className="section-label justify-center">
          <span className="w-6 h-px bg-teal-500" />
          Transparent Pricing
          <span className="w-6 h-px bg-teal-500" />
        </span>

        {/* Heading */}
        <h1 className="section-title mb-6 sm:mb-8">
          Know What You Pay, Before You Pay
        </h1>

        {/* Description */}
        <p className="section-subtitle">
          We believe in complete financial transparency. Every price is listed
          upfront — no hidden fees, no surprises. All prices in Bangladeshi Taka
          (BDT).
        </p>
      </div>
    </section>
  );
}
