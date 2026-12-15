import Image from "next/image";

export default function AiCarTools({ copy }) {
  return (
    <section className="pb-16 sm:pb-18 lg:pb-26 pt-10">
      <div className="mycontainer">
        {/* Heading */}
        <div className="mx-auto mb-8 max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            {copy.title}
          </h2>
          <p className="mt-2 text-base font-medium text-white sm:text-lg lg:text-xl">
            {copy.description}
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {copy.items.map((tool) => (
            <div
              key={tool.title}
              className="rounded-3xl bg-gradient-to-t from-[#FFFFFF33] via-[#FFFFFF15] to-[#FFFFFF00] p-4 pb-6 text-center sm:p-5 sm:pb-8 lg:p-6 lg:pb-8"
            >
              <Image
                src={tool.image}
                alt={tool.imageAlt}
                width={600}
                height={600}
                sizes="(max-width: 639px) 82vw, (max-width: 1023px) 42vw, 27vw"
                className="h-auto w-full rounded-2xl border border-[#333333]"
              />

              <h3 className="mt-6 text-2xl font-semibold text-white sm:mt-7 lg:text-[28px]">
                {tool.title}
              </h3>
              <p className="mx-auto mt-2 max-w-[340px] text-base text-white/90 sm:text-lg lg:text-xl">
                {tool.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
