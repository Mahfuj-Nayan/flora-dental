/* ===== components/pricing/NoticeBanner.tsx ===== */

import { Link } from "@/i18n/navigation";
import { Info } from "lucide-react";

export default function NoticeBanner() {
  return (
    <div className="bg-teal-50 dark:bg-teal-900/20 border-y border-teal-100 dark:border-teal-800/50 py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center gap-3 sm:gap-4 justify-center text-sm text-teal-700 dark:text-teal-300">
        <Info className="w-4 h-4 flex-shrink-0" />

        <div className="flex flex-col sm:flex-row items-center gap-1 text-center sm:text-left">
          <span>
            Prices listed are standard rates and may vary based on individual
            assessment. Treatment plans include a full cost breakdown before any
            procedure begins.
          </span>

          <Link
            href="/contact"
            className="font-semibold underline hover:text-teal-600 dark:hover:text-teal-200 transition-colors whitespace-nowrap"
          >
            Get a Free Quote →
          </Link>
        </div>
      </div>
    </div>
  );
}
