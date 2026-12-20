import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#FFF9F5] px-6 text-center dark:bg-[#171324]">
      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-[#FFD6E5] font-fredoka text-4xl font-bold text-[#A83D68] shadow-pastel dark:bg-[#30263F] dark:text-[#FF9BC1]">
        404
      </div>
      <h1 className="font-fredoka text-4xl font-bold text-[#382C35] sm:text-5xl dark:text-[#FFF7FA]">
        Oops! My Ice Cream Fell.
      </h1>
      <p className="mt-3 max-w-md font-dm text-base text-[#705F69] dark:text-[#D3C4DA]">
        Looks like this page melted away. Let&apos;s get you back somewhere sweet.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-[#A83D68] px-6 py-3 font-jakarta text-sm font-semibold text-white shadow-pastel transition hover:-translate-y-0.5 dark:bg-[#FF9BC1] dark:text-[#171324]"
      >
        Take Me Home
      </Link>
    </main>
  );
}
