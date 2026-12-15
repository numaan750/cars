import Image from "next/image";
import Link from "next/link";

export default function AboutPage({ data }) {
  return (
    <main className="bg-[#111111] text-white">
      <section className="overflow-hidden border-b border-white/10 bg-black pb-12 pt-32 sm:pb-16 sm:pt-36 lg:pb-20 lg:pt-44">
        <div className="mycontainer">
          <div className="max-w-4xl">
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#FF003C]">
              {data.eyebrow}
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              {data.title}
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-8 text-white/70 sm:text-lg sm:leading-9 lg:text-xl">
              {data.introduction}
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mycontainer grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#FF003C]">
              Our story
            </p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Visualize what comes next
            </h2>
            <p className="mt-5 text-base leading-8 text-white/70 sm:text-lg sm:leading-9">
              {data.story}
            </p>
            <Link
              href="/contact"
              className="mt-7 inline-flex rounded-full bg-[#FF003C] px-6 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90 sm:px-8 sm:py-4 sm:text-base"
            >
              Contact Us
            </Link>
          </div>
          <Image
            src={data.image}
            alt={data.imageAlt}
            width={1000}
            height={760}
            sizes="(max-width: 1023px) 90vw, 45vw"
            className="h-auto w-full rounded-3xl"
          />
        </div>
      </section>

      <section className=" pt-16 sm:pt-18 lg:pt-26 bg-black">
        <div className="mycontainer">
          <div className="grid gap-5 md:grid-cols-3">
            {data.values.map((value, index) => (
              <article
                key={value.title}
                className="rounded-3xl border border-white/10 bg-[#181818] p-6 sm:p-8"
              >
                <span className="text-sm font-bold text-[#FF003C]">
                  0{index + 1}
                </span>
                <h3 className="mt-5 text-xl font-bold sm:text-2xl">
                  {value.title}
                </h3>
                <p className="mt-3 text-base leading-7 text-white/65">
                  {value.text}
                </p>
              </article>
            ))}
          </div>
          {/* <div className="mt-10 rounded-3xl bg-[#36090F] px-6 py-8 text-center sm:px-10 sm:py-10">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#FF003C]">
              Our mission
            </p>
            <p className="mx-auto mt-4 max-w-4xl text-xl font-semibold leading-8 text-white sm:text-2xl sm:leading-10">
              {data.mission}
            </p>
          </div> */}
        </div>
      </section>
    </main>
  );
}
