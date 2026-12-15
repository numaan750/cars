import ContactUs from "@/components/ContactUs";
import { getHomePageContent } from "@/content/homePageContent";

export const metadata = {
  title: "Contact Us",
  description: "Contact the Carix team for support and questions.",
};

export default function ContactPage() {
  return (
    <main className="pb-16 pt-20 sm:pb-18 sm:pt-24 lg:pb-26 lg:pt-32">
      <ContactUs copy={getHomePageContent("en").contact} />
    </main>
  );
}
