const isDevelopment = process.env.NODE_ENV === "development";
const defaultSiteUrl = isDevelopment
  ? "http://localhost:3000"
  : "https://www.carix.com";
const configuredSiteUrl = isDevelopment
  ? process.env.LOCAL_SITE_URL?.trim()
  : process.env.SITE_URL?.trim();

export const SITE_URL = (configuredSiteUrl || defaultSiteUrl).replace(/\/+$/, "");

function firstHeaderValue(headers, name) {
  return headers.get(name)?.split(",")[0]?.trim();
}

export function getRequestSiteUrl(headers) {
  const host =
    firstHeaderValue(headers, "x-forwarded-host") ??
    firstHeaderValue(headers, "host");
  const protocol =
    firstHeaderValue(headers, "x-forwarded-proto") ??
    (isDevelopment ? "http" : "https");

  if (!host || !/^https?$/i.test(protocol)) {
    return SITE_URL;
  }

  try {
    const url = new URL(`${protocol}://${host}`);
    if (
      url.pathname !== "/" ||
      url.search ||
      url.hash ||
      url.username ||
      url.password
    ) {
      return SITE_URL;
    }

    return url.origin;
  } catch {
    return SITE_URL;
  }
}
