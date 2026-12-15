import Image from "next/image";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

export default function BlogCard({ post }) {
  return (
    <article className="h-full overflow-hidden rounded-3xl border border-white/10 bg-[#111111] transition hover:-translate-y-1 hover:border-[#FF003C]/70 hover:shadow-[0_16px_50px_#ff003c20]">
      <Link
        href={`/blog/${encodeURIComponent(post.slug)}`}
        prefetch={false}
        className="group flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF003C]"
      >
        <div className="p-4">
          {post.image ? (
            <Image
              src={post.image}
              alt={post.imageAlt}
              width={post.imageWidth}
              height={post.imageHeight}
              unoptimized
              sizes="(max-width: 640px) 90vw, (max-width: 1280px) 45vw, 30vw"
              className="aspect-[16/9] w-full rounded-2xl bg-black object-cover"
            />
          ) : (
            <div
              role="img"
              aria-label={post.imageAlt}
              className="flex aspect-[16/9] items-center justify-center rounded-2xl bg-gradient-to-br from-[#36090F] to-[#111111]"
            >
              <span className="px-6 text-center text-xl font-bold text-white">
                CARIX
              </span>
            </div>
          )}
        </div>
        <div className="flex flex-1 flex-col px-5 pb-5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-white/55">
            {post.date && (
              <>
                <time dateTime={post.dateTime || undefined}>{post.date}</time>
                <span aria-hidden="true">&middot;</span>
              </>
            )}
            <span>{post.readTime}</span>
          </div>
          <p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-[#FF003C]">
            {post.category}
          </p>
          <h2 className="mt-2 break-words text-xl font-bold leading-snug text-white transition-colors group-hover:text-[#FF536F]">
            {post.title}
          </h2>
          {post.excerpt && (
            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-white/65">
              {post.excerpt}
            </p>
          )}
          <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-[#FF536F]">
            Read article
            <FaArrowRight aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}
