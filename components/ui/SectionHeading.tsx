interface SectionHeadingProps {
  title: string;
  accent: string;
  subtitle?: string;
}

export default function SectionHeading({ title, accent, subtitle }: SectionHeadingProps) {
  return (
    <div className="max-w-3xl mb-10 sm:mb-12">
      <h2 className="font-display text-4xl sm:text-5xl font-semibold text-cream leading-[1.15]">
        {title} <span className="italic text-petal">{accent}</span>
      </h2>
      {subtitle && <p className="mt-4 text-base sm:text-lg text-mauve leading-relaxed">{subtitle}</p>}
    </div>
  );
}
