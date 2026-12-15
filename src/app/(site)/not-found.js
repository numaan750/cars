import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-1 items-center bg-black px-5 pb-16 pt-28 text-center text-white sm:pt-32">
      <div className="mx-auto max-w-xl">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#FF003C]">
          404 error
        </p>
        <h1 className="mt-4 text-4xl font-bold sm:text-5xl">Page not found</h1>
        <p className="mt-4 text-base leading-7 text-white/65 sm:text-lg">
          The page you requested does not exist or may have moved.
        </p>
        <Link
          href="/"
          className="mt-7 inline-flex rounded-full bg-[#FF003C] px-7 py-3 font-bold text-white transition-colors hover:bg-[#D90032]"
        >
          Return home
        </Link>
      </div>
    </main>
  );
}
