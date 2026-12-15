"use client";

import dynamic from "next/dynamic";

function SectionFallback({ label, minHeight }) {
  return (
    <section
      aria-busy="true"
      aria-label={`Loading ${label}`}
      className="mycontainer flex items-center justify-center py-16 sm:py-18 lg:py-26"
      style={{ minHeight }}
    >
      <span className="sr-only">Loading {label}</span>
      <div className="h-1 w-24 animate-pulse rounded-full bg-white/10" />
    </section>
  );
}

export const DynamicDreamCars = dynamic(() => import("./DreamCars"), {
  loading: () => <SectionFallback label="dream cars" minHeight={520} />,
});

export const DynamicContactUs = dynamic(() => import("./ContactUs"), {
  loading: () => <SectionFallback label="contact form" minHeight={680} />,
});

export const DynamicFaq = dynamic(() => import("./Faq"), {
  loading: () => (
    <SectionFallback label="frequently asked questions" minHeight={620} />
  ),
});
