// components/SectionHeader.tsx

interface SectionHeaderProps {
  label?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionHeader({
  label,
  title,
  subtitle,
  centered = true,
  light = false,
}: SectionHeaderProps) {
  return (
    <div className={centered ? "text-center" : ""}>
      {label && (
        <span
          className={`section-label justify-${centered ? "center" : "start"}`}
        >
          <span className="w-6 h-px bg-primary-brand" />
          {label}
          <span className="w-6 h-px bg-primary-brand" />
        </span>
      )}
      <h2 className={`section-title ${light ? "text-white" : ""}`}>{title}</h2>
      {subtitle && (
        <p
          className={`section-subtitle max-w-2xl ${centered ? "mx-auto" : ""} ${light ? "text-slate-300" : ""}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
