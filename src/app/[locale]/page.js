import { notFound } from "next/navigation";
import HomePageContent from "@/components/HomePageContent";
import { homePageLocales } from "@/content/homePageContent";
import { getHomePageMetadata } from "@/lib/homePageSeo";

export function generateStaticParams() {
  return homePageLocales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return getHomePageMetadata(
    homePageLocales.includes(locale) ? locale : "en",
  );
}

export default async function LocalizedHomePage({ params }) {
  const { locale } = await params;

  if (!homePageLocales.includes(locale)) {
    notFound();
  }

  return <HomePageContent locale={locale} />;
}
