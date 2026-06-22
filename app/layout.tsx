// app/layout.tsx

import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body className="antialiased min-h-screen flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange={false}
        >
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
