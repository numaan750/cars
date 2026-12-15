import { notFound } from "next/navigation";
import "../globals.css";
import Navbar from "@/mutual-components/Navbar";
import Footer from "@/mutual-components/Footer";
import { homePageLocales, getHomePageContent } from "@/content/homePageContent";
import kanitFont from "@/lib/kanitFont";

export const metadata = {
  title: {
    default: "Carix | AI Car Builder & Modifier",
    template: "%s | Carix",
  },
  description:
    "Design, customize, and visualize your dream car with AI-powered tools from Carix.",
  applicationName: "Carix",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export default async function LocaleRootLayout({ children, params }) {
  const { locale } = await params;

  if (!homePageLocales.includes(locale)) {
    notFound();
  }

  const copy = getHomePageContent(locale);

  return (
    <html
      lang={copy.languageTag}
      dir={copy.direction ?? "ltr"}
      className={`${kanitFont.variable} h-full antialiased`}
    >
      <body className="flex min-h-full min-w-0 flex-col">
        <Navbar locale={locale} />
        {children}
        <Footer locale={locale} />
      </body>
    </html>
  );
}
