import Image from 'next/image';

export default function HowItWorks({ copy }) {
  return (
    <section className="relative overflow-hidden bg-[#111111] py-16 sm:py-18 lg:py-26">
      {/* Background: red block aur black triangle (sirf bari screen par) */}
      <div className="pointer-events-none absolute right-0 top-0 hidden h-[73%] w-[44%] bg-[#E32A2F] lg:block" />
      <div className="pointer-events-none absolute bottom-0 right-0 hidden h-full w-full bg-black [clip-path:polygon(53%_73%,100%_73%,100%_100%)] lg:block" />

      <div className="mycontainer relative z-10">
        {/* Heading */}
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            {copy.title}
          </h2>
          <p className="mt-2 text-base font-medium text-white sm:mt-2 sm:text-lg lg:text-xl">
            {copy.description}
          </p>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-0">
          {/* Left side: cards */}
          <div className="flex flex-col gap-6 lg:gap-14">
            {copy.steps.map((item) => (
              <div
                key={item.label}
                className={`w-full rounded-2xl bg-gradient-to-r from-[#FFFFFF4D] via-[#FFFFFF2D] to-transparent p-5 sm:p-6 lg:max-w-[560px] lg:p-7 ${item.position}`}
              >
                <span className="inline-block rounded-full bg-[#FF003C] px-4 py-2 text-xs font-semibold text-white sm:text-sm">
                  {item.label}
                </span>

                <h3 className="mt-5 text-xl font-semibold text-white sm:text-2xl lg:mt-6 lg:text-[28px]">
                  {item.title}
                </h3>

                <p className="mt-3 max-w-[440px] text-base leading-relaxed text-white/60 sm:text-lg lg:mt-5 lg:text-xl lg:leading-9">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Right side: car image */}
          <div className="rounded-3xl bg-[#A62226] p-4 sm:p-8 lg:-ml-18 lg:bg-transparent lg:p-0">
            <Image
              src="/home-images/How-the-Magic-Happens.png"
              alt={copy.imageAlt}
              width={1000}
              height={800}
              sizes="(max-width: 1023px) 82vw, 45vw"
              className="mx-auto h-auto w-full max-w-[700px] lg:max-w-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
