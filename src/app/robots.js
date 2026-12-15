import { headers } from "next/headers";
import { getRequestSiteUrl } from "@/lib/siteConfig";

export default async function robots() {
  const siteUrl = getRequestSiteUrl(await headers());

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
