import { getHomePageContent } from "@/content/homePageContent";
import { getAppStoreUrl, getMarketProfile } from "@/lib/markets";
import { SITE_URL } from "@/lib/siteConfig";

const siteUrl = SITE_URL;
const socialImage = "/home-images/Build-Your-Dream-Car-With-AI.png";
const organizationId = `${siteUrl}/#organization`;
const websiteId = `${siteUrl}/#website`;
const languageAlternates = {
  en: "/",
  "en-US": "/us",
  "en-GB": "/uk",
  "de-DE": "/de",
  "fr-FR": "/fr",
  "ru-RU": "/ru",
  "zh-CN": "/cn",
  "pt-BR": "/br",
  "ja-JP": "/jp",
  "es-MX": "/mx",
  "vi-VN": "/vn",
  "it-IT": "/it",
  "ar-SA": "/sa",
  "x-default": "/",
};

function getCanonicalPath(locale) {
  return locale === "en" ? "/" : `/${locale}`;
}

function getCountryEntity(market, countryId) {
  return {
    "@type": "Country",
    "@id": countryId,
    name: market.countryName,
    identifier: market.countryCode,
  };
}

export function getHomePageMetadata(locale = "en") {
  const copy = getHomePageContent(locale);
  const canonicalPath = getCanonicalPath(locale);
  const image = {
    url: socialImage,
    width: 1822,
    height: 870,
    alt: copy.seo.socialImageAlt,
  };

  return {
    metadataBase: new URL(siteUrl),
    title: { absolute: copy.seo.title },
    description: copy.seo.description,
    keywords: copy.seo.keywords,
    alternates: {
      canonical: canonicalPath,
      languages: languageAlternates,
    },
    openGraph: {
      title: copy.seo.title,
      description: copy.seo.description,
      url: canonicalPath,
      siteName: "Carix",
      locale: copy.openGraphLocale,
      type: "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.seo.title,
      description: copy.seo.description,
      images: [socialImage],
    },
  };
}

export function getHomePageStructuredData(locale = "en") {
  const copy = getHomePageContent(locale);
  const canonicalUrl = `${siteUrl}${getCanonicalPath(locale)}`;
  const market = getMarketProfile(locale);
  const countryId = `${canonicalUrl}#country`;
  const webpageId = `${canonicalUrl}#webpage`;
  const softwareApplicationId = `${canonicalUrl}#software-application`;
  const appStoreUrl = getAppStoreUrl(locale);
  const country = getCountryEntity(market, countryId);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: "Carix",
        url: siteUrl,
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}/carix.png`,
        },
        email: "support@carix.com",
        telephone: "+92-300-1234968",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Faisalabad",
          addressRegion: "Punjab",
          addressCountry: "PK",
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: "Carix",
        url: siteUrl,
        publisher: { "@id": organizationId },
      },
      {
        "@type": "WebPage",
        "@id": webpageId,
        url: canonicalUrl,
        name: copy.seo.title,
        description: copy.seo.description,
        inLanguage: copy.languageTag,
        isPartOf: { "@id": websiteId },
        about: { "@id": softwareApplicationId },
        audience: {
          "@type": "Audience",
          geographicArea: { "@id": countryId },
        },
        spatialCoverage: { "@id": countryId },
      },
      {
        "@type": "SoftwareApplication",
        "@id": softwareApplicationId,
        name: "Carix",
        description: copy.seo.softwareDescription,
        url: canonicalUrl,
        image: `${siteUrl}${socialImage}`,
        applicationCategory: "DesignApplication",
        operatingSystem: "iOS 15.0 or later",
        inLanguage: copy.languageTag,
        countriesSupported: market.countryCode,
        mainEntityOfPage: { "@id": webpageId },
        publisher: { "@id": organizationId },
        downloadUrl: appStoreUrl,
        installUrl: appStoreUrl,
        offers: {
          "@type": "Offer",
          price: 0,
          priceCurrency: market.currency,
          url: appStoreUrl,
          availability: "https://schema.org/OnlineOnly",
          eligibleRegion: { "@id": countryId },
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        inLanguage: copy.languageTag,
        isPartOf: { "@id": webpageId },
        about: { "@id": softwareApplicationId },
        mainEntity: copy.faq.items.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      {
        "@type": "HowTo",
        "@id": `${canonicalUrl}#how-to`,
        inLanguage: copy.languageTag,
        name: copy.howTo.title,
        description: copy.howTo.description,
        isPartOf: { "@id": webpageId },
        about: { "@id": softwareApplicationId },
        step: copy.howTo.steps.map((step, index) => ({
          "@type": "HowToStep",
          position: index + 1,
          name: step.title,
          text: step.description,
        })),
      },
      country,
    ],
  };
}
