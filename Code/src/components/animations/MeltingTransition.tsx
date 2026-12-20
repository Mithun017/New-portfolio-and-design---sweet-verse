export function MeltingTransition({
  fillClass = "fill-[#FFF0F3] dark:fill-[#251D35]",
}: {
  fillClass?: string;
}) {
  return (
    <div className="w-full overflow-hidden leading-none" aria-hidden="true">
      <svg
        viewBox="0 0 1440 90"
        className={`h-12 w-full md:h-20 ${fillClass}`}
        preserveAspectRatio="none"
      >
        <path d="M0,32 C180,88 320,8 480,44 C640,80 780,12 960,48 C1140,84 1280,18 1440,40 L1440,90 L0,90 Z" />
      </svg>
    </div>
  );
}
