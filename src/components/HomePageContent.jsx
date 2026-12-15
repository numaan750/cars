import Main from "@/components/Main";
import { getHomePageStructuredData } from "@/lib/homePageSeo";

export default function HomePageContent({ locale }) {
  const structuredData = getHomePageStructuredData(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <Main locale={locale} />
    </>
  );
}
