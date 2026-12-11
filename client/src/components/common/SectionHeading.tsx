interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export function SectionHeading({
  title,
  subtitle,
  centered = true,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={`mb-16 ${centered ? "text-center" : "text-left"}`}>
      {subtitle && (
        <span className="text-gold tracking-[0.2em] uppercase text-sm font-medium block mb-4">
          {subtitle}
        </span>
      )}
      <h2
        className={`text-4xl md:text-5xl font-display ${light ? "text-white" : "text-black"}`}
      >
        {title}
      </h2>
    </div>
  );
}
