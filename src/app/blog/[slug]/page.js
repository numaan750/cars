import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import BlogPost from "@/components/BlogPost";
import { getBlogPostPageData } from "@/lib/blogs";

const slugPattern = /^[a-z0-9][a-z0-9_-]{0,199}$/i;
const unavailableMetadata = {
  title: "Carix Blog | Car Builds, Customization & AI",
  description:
    "Explore Carix guides and ideas for designing and customizing your dream car.",
};

export async function generateMetadata({ params }) {
  await connection();
  const { slug } = await params;

  if (!slugPattern.test(slug)) {
    return { title: "Article not found | Carix Blog" };
  }
  const data = await getBlogPostPageData(slug);
  if (data?.unavailable) {
    return unavailableMetadata;
  }
  if (!data?.post) {
    return { title: "Article not found | Carix Blog" };
  }
  return {
    title: `${data.post.title} | Carix Blog`,
    description: data.post.excerpt,
  };
}

function BlogPostLoading() {
  return (
    <main
      aria-label="Loading article"
      aria-busy="true"
      className="min-h-[60vh] w-full flex-1 bg-black pb-16 pt-28 md:pt-32"
    >
      <div className="mycontainer">
        <div className="mb-6 flex animate-pulse gap-2">
          <div className="h-4 w-10 rounded bg-white/10" />
          <div className="h-4 w-2 rounded bg-white/10" />
          <div className="h-4 w-12 rounded bg-white/10" />
          <div className="h-4 w-2 rounded bg-white/10" />
          <div className="h-4 w-40 rounded bg-white/10" />
        </div>
        <div className="grid min-w-0 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px] xl:gap-12">
          <article className="min-w-0 animate-pulse">
            <div className="h-3 w-24 rounded bg-white/10" />
            <div className="mt-3 h-3 w-48 rounded bg-white/10" />
            <div className="mt-4 h-9 w-4/5 rounded bg-white/10 md:h-10" />
            <div className="mt-4 h-4 w-full rounded bg-white/10" />
            <div className="mt-2 h-4 w-3/4 rounded bg-white/10" />
            <div className="mt-6 aspect-[16/9] rounded-2xl bg-[#111111]" />
            <section className="mt-6 rounded-2xl border border-white/10 bg-[#111111] p-5 md:p-6">
              <div className="h-4 w-40 rounded bg-white/10" />
              <div className="mt-4 h-4 w-full rounded bg-white/10" />
              <div className="mt-2 h-4 w-4/5 rounded bg-white/10" />
              <div className="mt-5 flex gap-3">
                <div className="h-12 w-32 rounded-xl bg-white/10" />
                <div className="h-12 w-28 rounded-xl bg-white/10" />
              </div>
            </section>
            <div className="mt-8 space-y-4">
              <div className="h-6 w-2/3 rounded bg-white/10" />
              <div className="h-4 w-full rounded bg-white/10" />
              <div className="h-4 w-full rounded bg-white/10" />
              <div className="h-4 w-5/6 rounded bg-white/10" />
              <div className="h-6 w-1/2 rounded bg-white/10" />
              <div className="h-4 w-full rounded bg-white/10" />
            </div>
          </article>
          <aside className="space-y-5 lg:sticky lg:top-28">
            {[0, 1].map((item) => (
              <section
                key={item}
                className="animate-pulse rounded-2xl border border-white/10 bg-[#111111] p-5"
              >
                <div className="h-5 w-32 rounded bg-white/10" />
                <div className="mt-4 space-y-3">
                  <div className="h-4 w-full rounded bg-white/10" />
                  <div className="h-4 w-4/5 rounded bg-white/10" />
                  <div className="h-4 w-11/12 rounded bg-white/10" />
                </div>
              </section>
            ))}
          </aside>
        </div>
      </div>
    </main>
  );
}

function BlogUnavailable() {
  return (
    <main className="min-h-[60vh] w-full flex-1 bg-black pb-16 pt-28 text-white md:pt-32">
      <div className="mycontainer">
        <p
          role="alert"
          className="rounded-2xl border border-[#FF003C]/40 bg-[#111111] p-6 text-center text-white/75"
        >
          This article is temporarily unavailable. Please try again later.
        </p>
      </div>
    </main>
  );
}

async function BlogPostContent({ params }) {
  await connection();
  const { slug } = await params;

  if (!slugPattern.test(slug)) {
    notFound();
  }
  const data = await getBlogPostPageData(slug);
  if (data?.unavailable) {
    return <BlogUnavailable />;
  }
  if (!data) {
    notFound();
  }
  return (
    <BlogPost
      key={data.post.slug}
      post={data.post}
      relatedPosts={data.relatedPosts}
    />
  );
}

export default function BlogPostPage({ params }) {
  return (
    <Suspense fallback={<BlogPostLoading />}>
      <BlogPostContent params={params} />
    </Suspense>
  );
}
