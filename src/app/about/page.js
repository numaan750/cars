import AboutPage from "@/components/AboutPage";
import { aboutContent } from "@/content/about";

export const metadata = {
  title: "About Us",
  description: "Discover the mission and story behind Carix.",
};

export default function AboutRoute() {
  return <AboutPage data={aboutContent} />;
}
