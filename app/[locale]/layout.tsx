import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { Inter, Noto_Serif_Bengali } from "next/font/google";

import "./globals.css";

import { routing } from "@/i18n/routing";

import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import FloraAIWidget from "@/components/chat/FloraAIWidget";

// 1. Initialize fonts
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const notoSerifBengali = Noto_Serif_Bengali({
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bangla",
});

export const metadata: Metadata = {
  title: {
    default: "BrightSmile Dental — Where Every Smile Tells a Story",
    template: "%s | BrightSmile Dental",
  },
  description:
    "BrightSmile Dental offers world-class dental care in Uttara, Dhaka. Led by Dr. Nadia Rahman — specialist in cosmetic dentistry, orthodontics, implants, and more.",
  keywords: [
    "dental clinic dhaka",
    "dentist uttara",
    "teeth whitening dhaka",
    "orthodontics bangladesh",
    "dental implants dhaka",
  ],
};

type Props = {
  children: React.ReactNode;
  params: Promise<{
    locale: string;
  }>;
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  // Validate locale
  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound();
  }

  // Load messages for current locale
  const messages = await getMessages();

  // 2. Select default font class based on locale
  const defaultFontClass = locale === "bn" ? "font-bangla" : "font-sans";

  return (
    <html
      lang={locale}
      className={`${inter.variable} ${notoSerifBengali.variable}`}
      suppressHydrationWarning
    >
      <body
        className={`${defaultFontClass} antialiased min-h-screen flex flex-col`}
      >
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem={false}
            disableTransitionOnChange={false}
          >
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <FloraAIWidget />
            <ScrollToTop />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
