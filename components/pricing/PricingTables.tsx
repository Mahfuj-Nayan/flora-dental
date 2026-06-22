/* ===== components/pricing/PricingTables.tsx ===== */

import { CheckCircle2, Tag } from "lucide-react";
import { pricingCategories } from "@/lib/data";

export default function PricingTables() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="space-y-6 sm:space-y-8">
          {pricingCategories.map((category, catIdx) => (
            <div
              key={category.category}
              className="card overflow-hidden"
              style={{ animationDelay: `${catIdx * 0.1}s` }}
            >
              {/* Category Header */}
              <div className="px-6 sm:px-8 py-4 sm:py-5 bg-gradient-to-r from-teal-600 to-teal-700 dark:from-teal-700 dark:to-teal-800 flex items-center gap-3">
                <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Tag className="w-4 h-4 text-white" />
                </div>
                <h2
                  className="text-white font-semibold text-lg sm:text-xl"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {category.category}
                </h2>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full min-w-[500px]">
                  {/* Table Head */}
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                      <th className="text-left px-6 sm:px-8 py-3 sm:py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        Treatment / Service
                      </th>
                      <th className="text-left px-6 sm:px-8 py-3 sm:py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider hidden sm:table-cell">
                        Notes
                      </th>
                      <th className="text-right px-6 sm:px-8 py-3 sm:py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        Price (BDT)
                      </th>
                    </tr>
                  </thead>

                  {/* Table Body */}
                  <tbody className="divide-y divide-slate-50 dark:divide-slate-800/70">
                    {category.items.map((item) => (
                      <tr
                        key={item.service}
                        className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors duration-150 group"
                      >
                        {/* Service Name */}
                        <td className="px-6 sm:px-8 py-4 sm:py-5">
                          <div className="flex items-center gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-teal-400 dark:text-teal-500 flex-shrink-0 opacity-60 group-hover:opacity-100 transition-opacity" />
                            <span className="text-sm sm:text-base font-medium text-slate-700 dark:text-slate-200">
                              {item.service}
                            </span>
                          </div>

                          {/* Mobile Notes */}
                          {item.note && (
                            <p className="sm:hidden text-xs text-slate-400 dark:text-slate-500 ml-6 mt-2">
                              {item.note}
                            </p>
                          )}
                        </td>

                        {/* Notes - Desktop Only */}
                        <td className="px-6 sm:px-8 py-4 sm:py-5 hidden sm:table-cell">
                          {item.note ? (
                            <span className="inline-flex items-center px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-xs rounded-full whitespace-nowrap">
                              {item.note}
                            </span>
                          ) : (
                            <span className="text-slate-300 dark:text-slate-700 text-xs">
                              —
                            </span>
                          )}
                        </td>

                        {/* Price */}
                        <td className="px-6 sm:px-8 py-4 sm:py-5 text-right">
                          <span className="font-bold text-teal-600 dark:text-teal-400 text-sm sm:text-base tracking-tight">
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
      </div>
    </section>
  );
}
