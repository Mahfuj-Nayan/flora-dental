/* ===== components/pricing/PaymentOptions.tsx ===== */

export default function PaymentOptions() {
  const paymentMethods = [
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
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {paymentMethods.map(({ icon, title, desc }, idx) => (
            <div
              key={title}
              className="card p-6 sm:p-8 text-center card-hover"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              {/* Icon */}
              <div className="text-4xl sm:text-5xl mb-4 sm:mb-6">{icon}</div>

              {/* Title */}
              <h3 className="font-semibold text-slate-800 dark:text-white mb-3 sm:mb-4 text-lg">
                {title}
              </h3>

              {/* Description */}
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
