"use client";

import { useTransition } from "react";
import { useLocale } from "next-intl";
import { Languages } from "lucide-react";

// Note: Import these from your specific next-intl routing file.
// Depending on how you initialized next-intl, this might be "@/i18n/routing" or "@/i18n/navigation".
import { useRouter, usePathname } from "@/i18n/navigation";

export default function LanguageSwitcher() {
  const [isPending, startTransition] = useTransition();
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const toggleLanguage = () => {
    const nextLocale = locale === "en" ? "bn" : "en";

    startTransition(() => {
      // `router.replace` updates the URL with the new locale
      // while keeping the user on the exact same page path.
      router.replace(pathname, { locale: nextLocale });
    });
  };

  return (
    <button
      onClick={toggleLanguage}
      disabled={isPending}
      aria-label="Toggle language"
      className="flex items-center gap-2 px-3 py-2 rounded-full border border-border-outline bg-surface-glass backdrop-blur-md hover:border-border-hover hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-300 disabled:opacity-50"
    >
      <Languages className="w-4 h-4 text-primary-brand" />
      <span className="hidden sm:block text-xs sm:text-sm font-semibold tracking-wide">
        {locale === "en" ? "বাংলা" : "EN"}
      </span>
    </button>
  );
}
