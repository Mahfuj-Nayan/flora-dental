// components/Navbar.tsx

"use client";

import { useState, useEffect } from "react";
import { Link } from "@/i18n/navigation";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Sun, Moon, Menu, X, Stethoscope } from "lucide-react";
import { Button, buttonVariants } from "./ui/button";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const navLinks = [
  { translationKey: "home", href: "/" },
  { translationKey: "services", href: "/services" },
  // { translationKey: "priceList", href: "/pricing" },
  { translationKey: "contact", href: "/contact" },
];

export default function Navbar() {
  const t = useTranslations("Navbar");
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    // Defer setting mounted to avoid synchronous setState inside effect
    const id = window.setTimeout(() => setMounted(true), 0);
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    // Close mobile menu on route change (defer to avoid synchronous setState in effect)
    const id = window.setTimeout(() => setMobileOpen(false), 0);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-500 ${
          scrolled
            ? "bg-white/90 dark:bg-slate-950/90 backdrop-blur-lg shadow-md border-slate-100 dark:border-slate-800"
            : "bg-transparent border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18 py-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 bg-gradient-to-br from-cyan-500 to-cyan-700 rounded-xl flex items-center justify-center shadow-glow group-hover:shadow-glow-lg transition-shadow duration-300">
                <Stethoscope className="w-5 h-5 text-white" />
              </div>
              <div className="leading-tight">
                <p
                  className="font-display text-lg font-bold text-foreground leading-none"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {t("brand.title")}
                </p>
                <p className="text-[10px] font-medium tracking-widest text-primary-brand uppercase">
                  {t("brand.subtitle")}
                </p>
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link text-[15px] transition-colors duration-200 pb-0.5 ${
                    pathname === link.href
                      ? "text-primary-brand active"
                      : "text-muted-foreground hover:text-primary-brand"
                  }`}
                >
                  {t(`navLinks.${link.translationKey}`)}
                </Link>
              ))}
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-3">
              {/* Language Switcher */}
              <LanguageSwitcher />

              {/* Theme Toggle */}
              {mounted && (
                <button
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-primary-brand dark:hover:bg-primary-light hover:text-white transition-all duration-200"
                  aria-label={t("accessibility.toggleTheme")}
                >
                  {theme === "dark" ? (
                    <Sun className="w-4 h-4" />
                  ) : (
                    <Moon className="w-4 h-4" />
                  )}
                </button>
              )}

              {/* CTA Button (Desktop) */}
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ variant: "outline-custom" }),
                  "hidden md:inline-flex h-auto px-5 py-2.5 rounded-2xl border-2 border-primary-brand text-primary-brand hover:bg-primary-brand hover:text-white",
                )}
              >
                {t("buttons.bookAppointment")}
              </Link>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-primary-brand hover:text-white transition-all duration-200"
                aria-label={t("accessibility.toggleMenu")}
              >
                {mobileOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${
            mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-white/95 dark:bg-slate-950/95 backdrop-blur-lg border-t border-slate-100 dark:border-slate-800 px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  pathname === link.href
                    ? "bg-primary-brand dark:bg-primary-light text-white"
                    : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                }`}
              >
                {t(`navLinks.${link.translationKey}`)}
              </Link>
            ))}
            <Link
              href="/contact"
              className="btn-primary mt-2 justify-center text-sm"
            >
              {t("buttons.bookAppointment")}
            </Link>
          </div>
        </div>
      </nav>

      {/* Spacer for sticky navbar */}
      <div className="h-[72px]" />
    </>
  );
}
