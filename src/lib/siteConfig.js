const isDevelopment = process.env.NODE_ENV === "development";
const defaultSiteUrl = isDevelopment
  ? "http://localhost:3000"
  : "https://www.carix.com";
const configuredSiteUrl = isDevelopment
  ? process.env.LOCAL_SITE_URL?.trim()
  : process.env.SITE_URL?.trim();

export const SITE_URL = (configuredSiteUrl || defaultSiteUrl).replace(/\/+$/, "");
