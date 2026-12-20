interface SectionHeadingProps {
  label: string;
  heading: string;
  subheading?: string;
  centered?: boolean;
}

export function SectionHeading({
  label,
  heading,
  subheading,
  centered = false,
}: SectionHeadingProps) {
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <span className="inline-block rounded-full bg-[#FFD6E5]/70 px-3.5 py-1 font-mono text-xs font-semibold tracking-wider text-[#A83D68] dark:bg-[#30263F] dark:text-[#FF9BC1]">
        {label}
      </span>
      <h2 className="mt-3 font-fredoka text-3xl font-bold tracking-tight text-[#382C35] sm:text-4xl md:text-5xl dark:text-[#FFF7FA]">
        {heading}
      </h2>
      {subheading && (
        <p className="mt-3 font-dm text-base text-[#705F69] sm:text-lg dark:text-[#D3C4DA]">
          {subheading}
        </p>
      )}
    </div>
  );
}
