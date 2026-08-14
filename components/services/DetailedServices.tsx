"use client";

import { cn } from "@/lib/utils";
import SectionHeader from "@/components/SectionHeader";
import { useTranslations } from "next-intl";

const detailedServicesConfig = [
  {
    id: "consultation-diagnostics",
    imageUrl: "/services/consultation-examination.jpg",
  },
  {
    id: "scaling-polishing",
    imageUrl: "/services/dental-SPA.jpg",
  },
  {
    id: "root-canal-treatment",
    imageUrl: "/services/root-canal-treatment.jpg",
  },
  {
    id: "fillings-gap-closure",
    imageUrl: "/services/gap-filling-closure.jpg",
  },
  {
    id: "crowns-bridges-zirconia",
    imageUrl: "/services/zirconia-crown-placement.jpg",
  },
  {
    id: "extractions-oral-surgery",
    imageUrl: "/services/tooth-extractions.jpg",
  },
  {
    id: "pediatric-dentistry",
    imageUrl: "/services/child-care.jpg",
  },
  {
    id: "orthodontics-whitening-guards",
    imageUrl: "/services/orthodontics-whitening.jpg",
  },
];

export default function DetailedServices() {
  const t = useTranslations("Services.Detailed.header");

  return (
    <div className="py-10">
      {/* Header Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 sm:mb-12">
        <SectionHeader
          label={t("label")}
          title={t("title")}
          subtitle={t("subtitle")}
        />
      </div>

      {/* Alternating Compact Rows */}
      <div className="divide-y divide-slate-100 dark:divide-slate-800/60">
        {detailedServicesConfig.map((service, index) => (
          <ServiceShowcaseRow
            key={service.id}
            id={service.id}
            imageUrl={service.imageUrl}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}

function ServiceShowcaseRow({
  id,
  imageUrl,
  index,
}: {
  id: string;
  imageUrl: string;
  index: number;
}) {
  const t = useTranslations("Services.Detailed.items");
  const isEven = index % 2 === 0;

  return (
    <section
      className={cn(
        "py-8 lg:py-10 px-4 sm:px-6 lg:px-8 transition-colors duration-200",
        isEven ? "bg-background1" : "bg-background",
      )}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Static Image Box */}
          <div
            className={cn(
              "lg:col-span-5 relative rounded-xl overflow-hidden border border-slate-200/80 dark:border-slate-800 h-[200px] sm:h-[230px] lg:h-[250px]",
              isEven ? "lg:order-1" : "lg:order-2",
            )}
          >
            <img
              src={imageUrl}
              alt={t(`${id}.imageAlt`)}
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Compact Text Content */}
          <div
            className={cn(
              "lg:col-span-7 flex flex-col justify-center",
              isEven ? "lg:order-2" : "lg:order-1",
            )}
          >
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-2.5">
              {t(`${id}.title`)}
            </h3>

            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed mb-4">
              {t(`${id}.description`)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
