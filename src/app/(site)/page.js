import HomePageContent from "@/components/HomePageContent";
import { getHomePageMetadata } from "@/lib/homePageSeo";

export const metadata = getHomePageMetadata("en");

export default function HomePage() {
  return <HomePageContent locale="en" />;
}
