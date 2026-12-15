export default function LegalPage({ data }) {
  return (
    <main className="bg-black text-white">
      <section className="border-b border-white/10 bg-black pb-12 pt-32 sm:pb-16 sm:pt-36 lg:pb-20 lg:pt-44">
        <div className="mycontainer">
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#FF003C]">
            {data.eyebrow}
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            {data.title}
          </h1>
          <p className="mt-5 text-sm font-medium text-white/60 sm:text-base">
            Last updated: {data.updated}
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mycontainer">
          <div className="mx-auto max-w-full">
            <p className="border-b border-white/10 pb-8 text-base leading-8 text-white/80 sm:text-lg sm:leading-9 lg:text-xl lg:leading-9">
              {data.introduction}
            </p>

            <div className="mt-10 space-y-10 sm:mt-12 sm:space-y-12">
              {data.sections.map((section) => {
                const paragraphs =
                  typeof section.paragraphs === "string"
                    ? [section.paragraphs]
                    : section.paragraphs;

                return (
                  <section key={section.title}>
                    <h2 className="text-xl font-bold text-white sm:text-2xl">
                      {section.title}
                    </h2>
                    <div className="mt-4 space-y-4">
                      {paragraphs.map((paragraph) => (
                        <p
                          key={paragraph}
                          className="text-base leading-7 text-white/70 sm:text-lg sm:leading-8"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
