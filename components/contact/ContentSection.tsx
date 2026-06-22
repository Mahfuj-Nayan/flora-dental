/* ===== components/contact/ContentSection.tsx ===== */

import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";

export default function ContentSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Left: Contact Info */}
          <div className="lg:col-span-2">
            <ContactInfo />
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
