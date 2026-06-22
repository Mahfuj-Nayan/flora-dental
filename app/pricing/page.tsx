// app/pricing/page.tsx

import Link from "next/link";
import { ArrowRight, Info, CheckCircle2, Tag } from "lucide-react";
import { pricingCategories } from "@/lib/data";
import SectionHeader from "@/components/SectionHeader";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Price List — Transparent Dental Treatment Costs",
  description:
    "Browse clear, honest pricing for all dental treatments at BrightSmile Dental, Dhaka. No hidden fees, no surprises.",
};

export default function PricingPage() {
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
            Transparent Pricing
            <span className="w-6 h-px bg-teal-500" />
          </span>
          <h1 className="section-title mb-5">
            Know What You Pay, Before You Pay
          </h1>
          <p className="section-subtitle">
            We believe in complete financial transparency. Every price is listed
            upfront — no hidden fees, no surprises. All prices in Bangladeshi
            Taka (BDT).
          </p>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          NOTICE BANNER
      ════════════════════════════════════════════════ */}
      <div className="bg-teal-50 dark:bg-teal-900/20 border-y border-teal-100 dark:border-teal-800/50 py-4 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center gap-3 justify-center text-sm text-teal-700 dark:text-teal-300">
          <Info className="w-4 h-4 flex-shrink-0" />
          <span>
            Prices listed are standard rates and may vary based on individual
            assessment. Treatment plans include a full cost breakdown before any
            procedure begins.
          </span>
          <Link
            href="/contact"
            className="font-semibold underline hover:text-teal-600 dark:hover:text-teal-200"
          >
            Get a Free Quote →
          </Link>
        </div>
      </div>

      {/* ════════════════════════════════════════════════
          PRICING TABLES
      ════════════════════════════════════════════════ */}
      <section className="section-padding bg-white dark:bg-slate-900">
        <div className="container-max">
          <div className="space-y-10">
            {pricingCategories.map((category, catIdx) => (
              <div key={category.category} className="card overflow-hidden">
                {/* Category Header */}
                <div className="px-6 py-4 bg-gradient-to-r from-teal-600 to-teal-700 dark:from-teal-700 dark:to-teal-800 flex items-center gap-3">
                  <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                    <Tag className="w-4 h-4 text-white" />
                  </div>
                  <h2
                    className="text-white font-semibold text-lg"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {category.category}
                  </h2>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                        <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                          Treatment / Service
                        </th>
                        <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider hidden sm:table-cell">
                          Notes
                        </th>
                        <th className="text-right px-6 py-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                          Price (BDT)
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50 dark:divide-slate-800/70">
                      {category.items.map((item, itemIdx) => (
                        <tr
                          key={item.service}
                          className="price-row transition-colors duration-150 group"
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <CheckCircle2 className="w-4 h-4 text-teal-400 dark:text-teal-500 flex-shrink-0 opacity-60 group-hover:opacity-100 transition-opacity" />
                              <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                                {item.service}
                              </span>
                            </div>
                            {/* Notes shown inline on mobile */}
                            {item.note && (
                              <p className="sm:hidden text-xs text-slate-400 dark:text-slate-500 ml-6 mt-1">
                                {item.note}
                              </p>
                            )}
                          </td>
                          <td className="px-6 py-4 hidden sm:table-cell">
                            {item.note ? (
                              <span className="inline-flex items-center px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-xs rounded-full">
                                {item.note}
                              </span>
                            ) : (
                              <span className="text-slate-300 dark:text-slate-700 text-xs">
                                —
                              </span>
                            )}
                          </td>
                          <td className="px-6 py-4 text-right">
                            <span className="font-bold text-teal-600 dark:text-teal-400 text-sm tracking-tight">
                              ৳ {item.price.toLocaleString("en-BD")}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>

          {/* ── PAYMENT OPTIONS ── */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: "💳",
                title: "All Cards Accepted",
                desc: "Visa, MasterCard, bKash, Nagad, and all major mobile banking apps.",
              },
              {
                icon: "📅",
                title: "Easy EMI",
                desc: "Split your treatment cost into 3, 6, or 12-month instalments at 0% interest.",
              },
              {
                icon: "🏥",
                title: "Insurance Friendly",
                desc: "We work with Green Delta, MetLife, and other major insurance providers.",
              },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="card p-6 text-center card-hover">
                <div className="text-4xl mb-4">{icon}</div>
                <h3 className="font-semibold text-slate-800 dark:text-white mb-2">
                  {title}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm">
                  {desc}
                </p>
              </div>
            ))}
          </div>

          {/* ── CTA ── */}
          <div className="mt-14 bg-gradient-to-br from-teal-600 to-teal-800 rounded-3xl p-10 text-center relative overflow-hidden">
            <div className="absolute inset-0 tooth-bg opacity-20" />
            <div className="relative">
              <h2
                className="text-3xl text-white mb-3"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Ready to Start Your Treatment?
              </h2>
              <p className="text-teal-100 mb-7 max-w-xl mx-auto">
                Contact us for a personalised quote. We&apos;ll create a custom
                treatment plan that fits both your dental goals and your budget.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-teal-700 font-semibold rounded-full shadow-xl hover:bg-teal-50 transition-all duration-300 hover:-translate-y-0.5"
              >
                Book a Free Consultation
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
