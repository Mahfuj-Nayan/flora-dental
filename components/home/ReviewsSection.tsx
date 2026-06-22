/* ===== components/home/ReviewsSection.tsx ===== */

import { Star } from "lucide-react";
import { reviews } from "@/lib/data";
import StarRating from "@/components/StarRating";
import SectionHeader from "@/components/SectionHeader";

export default function ReviewsSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-950 tooth-bg">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <SectionHeader
          label="Patient Testimonials"
          title="Smiles That Speak for Themselves"
          subtitle="Don't just take our word for it — hear from the thousands of patients whose lives we've touched."
        />

        {/* Reviews Grid */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, idx) => (
            <div
              key={review.id}
              className="card card-hover p-6 cursor-default flex flex-col"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              {/* Quote mark */}
              <div className="text-5xl font-serif text-teal-200 dark:text-teal-800 leading-none mb-3 select-none">
                &ldquo;
              </div>

              {/* Rating */}
              <StarRating rating={review.rating} />

              {/* Review text */}
              <p className="mt-4 mb-6 text-slate-600 dark:text-slate-300 text-sm leading-relaxed flex-grow">
                {review.text}
              </p>

              {/* Author info */}
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-teal-600 text-white text-xs font-bold rounded-full flex items-center justify-center flex-shrink-0">
                    {review.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800 dark:text-white">
                      {review.name}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {review.role}
                    </p>
                  </div>
                </div>
                <span className="text-xs text-slate-400 dark:text-slate-500 whitespace-nowrap ml-2">
                  {review.date}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Overall Rating */}
        <div className="mt-12 sm:mt-14 text-center">
          <div className="inline-flex items-center gap-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-full px-6 sm:px-8 py-3 sm:py-4 shadow-card hover:shadow-lg transition-shadow">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 star-filled" />
              ))}
            </div>
            <span className="text-sm text-slate-600 dark:text-slate-400">
              <strong className="text-slate-900 dark:text-white">4.9/5</strong>{" "}
              average rating from{" "}
              <strong className="text-slate-900 dark:text-white">
                10,000+
              </strong>{" "}
              verified patients
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
