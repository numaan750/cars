import Hero from "./Hero";
import AiCarTools from "./AiCarTools";
import HowItWorks from "./HowItWorks";
import Testimonials from "./Testimonials";
import AboutApp from "./AboutApp";
import AboutUs from "./AboutUs";
import {
  DynamicContactUs,
  DynamicDreamCars,
  DynamicFaq,
} from "./DynamicHomeSections";
import { getHomePageContent } from "@/content/homePageContent";

export default function Main({ locale = "en" }) {
  const copy = getHomePageContent(locale);

  return (
    <main lang={copy.languageTag} className="min-w-0 flex-1 overflow-x-clip">
      <Hero copy={copy.hero} locale={locale} />
      <section className="bg-[#111111] py-12 sm:py-16 lg:py-20">
        <div className="mycontainer max-w-4xl text-center">
          <h2 className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
            {copy.definition.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/70 sm:text-lg sm:leading-8">
            {copy.definition.description}
          </p>
        </div>
      </section>
      <AiCarTools copy={copy.tools} />
      <HowItWorks copy={copy.howTo} />
      <DynamicDreamCars copy={copy.dreamCars} />
      <Testimonials copy={copy.testimonials} />
      <AboutApp copy={copy.app} locale={locale} />
      <AboutUs copy={copy.about} />
      <DynamicContactUs copy={copy.contact} />
      <DynamicFaq copy={copy.faq} />
    </main>
  );
}
