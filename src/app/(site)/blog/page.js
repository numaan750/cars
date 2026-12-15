import { Suspense } from "react";
import { connection } from "next/server";
import BlogListingCards from "@/components/BlogListingCards";
import { getBlogPostSummary, getBlogPostsResult } from "@/lib/blogs";

export const metadata = {
  title: "Carix Blog | Car Builds, Customization & AI",
  description:
    "Explore Carix guides, ideas, and tips for building and customizing your dream car.",
};

function BlogLoading() {
  return (
    <main
      aria-label="Loading blog articles"
      aria-busy="true"
      className="min-h-[60vh] w-full flex-1 bg-black pb-16 pt-28 text-white md:pt-32"
    >
      <div className="mycontainer">
        <header className="max-w-3xl animate-pulse">
          <div className="h-4 w-32 rounded bg-white/10" />
          <div className="mt-4 h-10 w-3/4 rounded bg-white/10 md:h-14" />
          <div className="mt-5 h-4 max-w-2xl rounded bg-white/10" />
          <div className="mt-2 h-4 w-2/3 max-w-2xl rounded bg-white/10" />
        </header>
        <section aria-label="Loading article cards" className="mt-10 md:mt-14">
          <div className="mb-5 h-7 w-36 animate-pulse border-b border-white/10 pb-3" />
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }, (_, index) => (
              <article
                key={index}
                className="animate-pulse rounded-3xl border border-white/10 bg-[#111111] p-4"
              >
                <div className="aspect-[16/9] rounded-2xl bg-white/10" />
                <div className="px-1 pb-1 pt-5">
                  <div className="h-3 w-32 rounded bg-white/10" />
                  <div className="mt-4 h-6 w-full rounded bg-white/10" />
                  <div className="mt-2 h-6 w-4/5 rounded bg-white/10" />
                  <div className="mt-4 h-4 w-full rounded bg-white/10" />
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

function BlogMessage({ children, isError = false }) {
  return (
    <div
      className={`rounded-3xl border bg-[#111111] px-6 py-12 text-center ${
        isError ? "border-red-500/40" : "border-white/10"
      }`}
      role={isError ? "alert" : undefined}
    >
      <p className="text-xl font-bold text-white">
        {isError ? "Articles are temporarily unavailable" : "More to explore"}
      </p>
      <p className="mx-auto mt-3 max-w-xl leading-7 text-white/65">
        {children}
      </p>
    </div>
  );
}

async function BlogListing() {
  await connection();
  const result = await getBlogPostsResult();

  return (
    <main className="min-h-[60vh] w-full flex-1 bg-black pb-16 pt-28 text-white md:pt-32">
      <div className="mycontainer min-w-0">
        <header className="max-w-4xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#FF003C]">
            Carix Blog
          </p>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight text-white md:text-6xl">
            Ideas for your next build
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/70 md:text-lg">
            Find inspiration, practical guides, and fresh ideas for designing
            and customizing the car you imagine.
          </p>
        </header>

        <section aria-label="Latest articles" className="mt-10 md:mt-14">
          {result.available ? (
            <>
              <div className="mb-5 flex items-center justify-between border-b border-white/15 pb-3">
                <h2 className="text-lg font-bold text-white">Latest articles</h2>
                {result.posts.length > 0 && (
                  <span className="text-sm text-white/55">
                    {result.posts.length}{" "}
                    {result.posts.length === 1 ? "article" : "articles"}
                  </span>
                )}
              </div>
              {result.posts.length ? (
                <BlogListingCards
                  posts={result.posts.map(getBlogPostSummary)}
                />
              ) : (
                <BlogMessage>
                  New articles are coming soon. Please check back for Carix
                  news and guides.
                </BlogMessage>
              )}
            </>
          ) : (
            <BlogMessage isError>
              Please try again later. We could not load articles right now.
            </BlogMessage>
          )}
        </section>
      </div>
    </main>
  );
}

export default function BlogPage() {
  return (
    <Suspense fallback={<BlogLoading />}>
      <BlogListing />
    </Suspense>
  );
}
