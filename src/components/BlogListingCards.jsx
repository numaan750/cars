"use client";

import { useState } from "react";
import BlogCard from "./BlogCard";

const PAGE_SIZE = 12;

export default function BlogListingCards({ posts }) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  return (
    <>
      <div className="grid min-w-0 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {posts.slice(0, visibleCount).map((post) => (
          <BlogCard key={post.id || post.slug} post={post} />
        ))}
      </div>
      {visibleCount < posts.length && (
        <div className="mt-9 flex justify-center">
          <button
            type="button"
            onClick={() =>
              setVisibleCount((count) =>
                Math.min(count + PAGE_SIZE, posts.length),
              )
            }
            className="rounded-full bg-[#FF003C] px-7 py-3 font-bold text-white transition-colors hover:bg-[#D90032] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF003C]"
          >
            Load more articles
          </button>
        </div>
      )}
    </>
  );
}
