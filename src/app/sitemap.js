import { cacheLife, cacheTag } from "next/cache";
import { homePageLocales } from "@/content/homePageContent";
import {
  BLOG_POSTS_CACHE_TAG,
  getBlogPostsResult,
} from "@/lib/blogs";
import { SITE_URL } from "@/lib/siteConfig";

const homePages = [
  { locale: "en", path: "/" },
  ...homePageLocales.map((locale) => ({ locale, path: `/${locale}` })),
];

const staticPages = [
  { path: "/about", changeFrequency: "monthly", priority: 0.7 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.8 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.6 },
  { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.3 },
  {
    path: "/terms-and-conditions",
    changeFrequency: "yearly",
    priority: 0.3,
  },
];

function getAbsoluteUrl(path) {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

export default async function sitemap() {
  "use cache";

  cacheTag(BLOG_POSTS_CACHE_TAG);

  const blogResult = await getBlogPostsResult();

  cacheLife(blogResult.available ? "hours" : "minutes");
  const lastModified = new Date();

  return [
    ...homePages.map(({ locale, path }) => ({
      url: getAbsoluteUrl(path),
      lastModified,
      priority: locale === "en" ? 1 : 0.9,
    })),
    ...staticPages.map(({ path, ...metadata }) => ({
      url: getAbsoluteUrl(path),
      ...metadata,
    })),
    ...(blogResult.available
      ? blogResult.posts.map((post) => ({
          url: getAbsoluteUrl(`/blog/${post.slug}`),
          lastModified: post.dateTime,
          changeFrequency: "monthly",
          priority: 0.6,
        }))
      : []),
  ];
}
