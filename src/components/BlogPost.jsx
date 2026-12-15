"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaApple, FaArrowRight, FaChevronDown } from "react-icons/fa";
import BlogCard from "./BlogCard";

function addScrollableTableWrappers(html) {
  return html.replace(
    /<table\b[^>]*>[\s\S]*?<\/table>/gi,
    (table) => `<div class="blog-table-scroll">${table}</div>`,
  );
}

export default function BlogPost({ post, relatedPosts }) {
  const [activeHeading, setActiveHeading] = useState(
    post.sections[0]?.id ?? "",
  );
  const [openFaqIndex, setOpenFaqIndex] = useState(null);
  const bodyHtml = addScrollableTableWrappers(post.bodyHtml);

  useEffect(() => {
    const headings = post.sections
      .map((section) => document.getElementById(section.id))
      .filter(Boolean);

    if (!headings.length) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      () => {
        const passedHeadings = headings.filter(
          (heading) => heading.getBoundingClientRect().top <= 180,
        );
        const currentHeading = passedHeadings[passedHeadings.length - 1];
        setActiveHeading(currentHeading?.id ?? headings[0].id);
      },
      { rootMargin: "-100px 0px -70% 0px", threshold: 0 },
    );

    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, [post.sections]);

  function scrollToHeading(event, sectionId) {
    event.preventDefault();
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <main className="w-full flex-1 overflow-x-clip bg-black pb-16 pt-28 text-white md:pt-32">
      <div className="mycontainer min-w-0">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 break-words text-sm text-white/55"
        >
          <Link href="/" className="transition-colors hover:text-[#FF536F]">
            Home
          </Link>
          <span className="px-2" aria-hidden="true">
            /
          </span>
          <Link
            href="/blog"
            className="transition-colors hover:text-[#FF536F]"
          >
            Blogs
          </Link>
          <span className="px-2" aria-hidden="true">
            /
          </span>
          <span className="text-white">{post.title}</span>
        </nav>

        <div className="grid min-w-0 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px] xl:gap-12">
          <article className="min-w-0">
            <header>
              <p className="text-xs font-bold tracking-[0.16em] text-[#FF536F]">
                {post.category}
              </p>
              {post.date && (
                <p className="mt-3 text-xs uppercase tracking-wider text-white/55">
                  Published{" "}
                  <time dateTime={post.dateTime || undefined}>{post.date}</time>
                  <span className="px-2" aria-hidden="true">
                    &middot;
                  </span>
                  {post.readTime}
                </p>
              )}
              <h1 className="mt-3 break-words text-3xl font-extrabold leading-tight text-white md:text-4xl">
                {post.title}
              </h1>
              {post.excerpt && (
                <p className="mt-4 text-base leading-relaxed text-white/70 md:text-lg">
                  {post.excerpt}
                </p>
              )}
              {post.image && (
                <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    width={post.imageWidth}
                    height={post.imageHeight}
                    unoptimized
                    priority
                    sizes="(max-width: 1024px) 90vw, 65vw"
                    className="block h-auto w-full object-cover"
                  />
                </div>
              )}
              <section className="mt-6 rounded-2xl border border-white/10 bg-[#111111] p-5 md:p-6">
                <p className="text-sm font-bold tracking-[0.16em] text-[#FF536F]">
                  BUILD YOUR NEXT IDEA WITH CARIX
                </p>
                <p className="mt-3 leading-relaxed text-white/70">
                  Turn your inspiration into a custom car concept and explore
                  what your next build could look like.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href="https://apps.apple.com/pk/app/car-modification-carix/id6754066173"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FF003C] px-5 py-3 font-semibold text-white transition-colors hover:bg-[#D90032]"
                  >
                    <FaApple aria-hidden="true" className="text-lg" />
                    Get the app
                  </a>
                  <Link
                    href="/blog"
                    className="inline-flex items-center justify-center rounded-full border border-white/20 px-5 py-3 font-semibold text-white transition-colors hover:border-[#FF003C] hover:text-[#FF536F]"
                  >
                    All articles
                  </Link>
                </div>
              </section>
            </header>

            {post.bodyHtml ? (
              <div
                className="blog-content mt-8 min-w-0"
                dangerouslySetInnerHTML={{ __html: bodyHtml }}
              />
            ) : (
              <p className="mt-8 rounded-xl border border-white/10 bg-[#111111] p-5 text-white/70">
                The full article is not available right now.
              </p>
            )}

            {post.faqs.length > 0 && (
              <section
                aria-label="Frequently asked questions"
                className="mt-12 border-t border-white/15 pt-8"
              >
                <h2 className="text-2xl font-extrabold text-white md:text-3xl">
                  Frequently asked questions
                </h2>
                <div className="mt-5 space-y-3">
                  {post.faqs.map((faq, index) => (
                    <div
                      key={`${faq.question}-${index}`}
                      className="rounded-xl border border-white/10 bg-[#111111]"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setOpenFaqIndex((current) =>
                            current === index ? null : index,
                          )
                        }
                        aria-expanded={openFaqIndex === index}
                        aria-controls={`blog-faq-answer-${post.slug}-${index}`}
                        className="flex w-full items-start justify-between gap-4 p-4 text-left font-semibold text-white sm:p-5"
                      >
                        <span className="min-w-0 flex-1 break-words">
                          {faq.question}
                        </span>
                        <FaChevronDown
                          aria-hidden="true"
                          className={`mt-1 shrink-0 text-[#FF536F] transition-transform duration-300 ${
                            openFaqIndex === index ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <div
                        id={`blog-faq-answer-${post.slug}-${index}`}
                        className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                          openFaqIndex === index
                            ? "grid-rows-[1fr]"
                            : "grid-rows-[0fr]"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="break-words px-4 pb-4 text-sm leading-relaxed text-white/70 sm:px-5 sm:text-base">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </article>

          <aside className="min-w-0 space-y-5 lg:sticky lg:top-28">
            <nav
              aria-label="On this article"
              className="rounded-2xl border border-white/10 bg-[#111111] p-5"
            >
              <h2 className="text-base font-bold text-white">On this article</h2>
              {post.sections.length ? (
                <ol className="mt-4 space-y-1.5">
                  {post.sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        onClick={(event) => scrollToHeading(event, section.id)}
                        aria-current={
                          activeHeading === section.id ? "location" : undefined
                        }
                        className={`block break-words rounded-lg px-3 py-2 text-sm leading-snug transition-colors ${
                          activeHeading === section.id
                            ? "bg-[#FF003C]/15 font-semibold text-[#FF536F]"
                            : "text-white/70 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="mt-3 text-sm text-white/55">
                  This article has no section headings.
                </p>
              )}
            </nav>

            <section className="rounded-2xl border border-white/10 bg-[#111111] p-5">
              <h2 className="text-base font-bold text-white">Related articles</h2>
              {relatedPosts.length ? (
                <ul className="mt-3 divide-y divide-white/10">
                  {relatedPosts.map((relatedPost) => (
                    <li
                      key={relatedPost.slug}
                      className="py-3 first:pt-0 last:pb-0"
                    >
                      <Link
                        href={`/blog/${encodeURIComponent(relatedPost.slug)}`}
                        prefetch={false}
                        className="break-words text-sm font-medium leading-snug text-white/75 transition-colors hover:text-[#FF536F]"
                      >
                        {relatedPost.title}
                      </Link>
                      <p className="mt-1 text-xs text-white/50">
                        {relatedPost.readTime}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm leading-relaxed text-white/65">
                  More articles are on the way.
                </p>
              )}
            </section>
          </aside>
        </div>

        <section className="mt-12 border-t border-white/15 pt-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-[#FF536F]">
                KEEP EXPLORING
              </p>
              <h2 className="mt-2 text-2xl font-extrabold text-white">
                More articles
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#FF536F] hover:text-white"
            >
              All articles
              <FaArrowRight aria-hidden="true" />
            </Link>
          </div>
          {relatedPosts.length ? (
            <div className="mt-6 grid min-w-0 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {relatedPosts.map((item) => (
                <BlogCard key={item.slug} post={item} />
              ))}
            </div>
          ) : (
            <p className="mt-5 rounded-2xl border border-white/10 bg-[#111111] p-6 text-center text-white/65">
              More articles are coming soon.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
