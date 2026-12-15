const appStorePath = "/app/car-modification-carix/id6754066173";

const marketProfiles = {
  en: {
    countryCode: "PK",
    countryName: "Pakistan",
    currency: "PKR",
    appStorefront: "pk",
  },
  us: {
    countryCode: "US",
    countryName: "United States",
    currency: "USD",
    appStorefront: "us",
  },
  uk: {
    countryCode: "GB",
    countryName: "United Kingdom",
    currency: "GBP",
    appStorefront: "gb",
  },
  de: {
    countryCode: "DE",
    countryName: "Germany",
    currency: "EUR",
    appStorefront: "de",
  },
  fr: {
    countryCode: "FR",
    countryName: "France",
    currency: "EUR",
    appStorefront: "fr",
  },
  ru: {
    countryCode: "RU",
    countryName: "Russia",
    currency: "RUB",
    appStorefront: "ru",
  },
  cn: {
    countryCode: "CN",
    countryName: "China",
    currency: "CNY",
    appStorefront: "cn",
  },
  br: {
    countryCode: "BR",
    countryName: "Brazil",
    currency: "BRL",
    appStorefront: "br",
  },
  jp: {
    countryCode: "JP",
    countryName: "Japan",
    currency: "JPY",
    appStorefront: "jp",
  },
  mx: {
    countryCode: "MX",
    countryName: "Mexico",
    currency: "MXN",
    appStorefront: "mx",
  },
  vn: {
    countryCode: "VN",
    countryName: "Vietnam",
    currency: "VND",
    appStorefront: "vn",
  },
  it: {
    countryCode: "IT",
    countryName: "Italy",
    currency: "EUR",
    appStorefront: "it",
  },
  sa: {
    countryCode: "SA",
    countryName: "Saudi Arabia",
    currency: "SAR",
    appStorefront: "sa",
  },
};

export function getMarketProfile(locale = "en") {
  return marketProfiles[locale] ?? marketProfiles.en;
}

export function getAppStoreUrl(locale = "en") {
  const market = getMarketProfile(locale);
  return `https://apps.apple.com/${market.appStorefront}${appStorePath}`;
}
