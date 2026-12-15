import Image from "next/image";
import Link from "next/link";
import { getAppStoreUrl } from "@/lib/markets";

const dome =
  "absolute bottom-10 left-1/2 aspect-square w-[220%] -translate-x-1/2 rounded-full sm:bottom-14 sm:w-[180%] lg:bottom-16 lg:w-[150%]";

const markers = [
  { label: "01", step: 2 },
  { label: "02", step: 1 },
  { label: "03", step: 0 },
  { label: "04", step: -1 },
  { label: "05", step: -2 },
];

const ringLines = [
  "rotate-[15.5deg] sm:rotate-[19.5deg] lg:rotate-[24deg]",
  "rotate-[5deg] sm:rotate-[6.5deg] lg:rotate-[8deg]",
  "-rotate-[5deg] sm:-rotate-[6.5deg] lg:-rotate-[8deg]",
  "-rotate-[15.5deg] sm:-rotate-[19.5deg] lg:-rotate-[24deg]",
];

export default function Hero({ copy, locale = "en" }) {
  const appStoreUrl = getAppStoreUrl(locale);

  return (
    <section className="relative overflow-hidden bg-black [container-type:inline-size]">
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#E32A2F] to-[#6B0405] " />

      <div
        className="hidden sm:block pointer-events-none absolute left-1/2 z-[1] aspect-square w-auto -translate-x-1/2 rounded-full sm:bottom-[84px] sm:h-[calc(108%_-_84px)] lg:bottom-[104px] lg:h-[calc(100%_-_88px)]"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 50% 22%, #FFFFFF80 0%, #FFFFFF40 40%, #FFFFFF00 100%), linear-gradient(180deg, #E8777BCC 0%, #E32A2F80 35%, #A81E2220 95%, #A81E2200 100%)",
        }}
      />
      <div
        className={`${dome} pointer-events-none z-20 border-[24px] border-[#262626] shadow-[0_0_0_100vmax_#000] sm:border-[32px] lg:border-[44px]`}
      >
        {" "}
        {ringLines.map((rotate, index) => (
          <div key={index} className={`absolute inset-0 ${rotate}`}>
            <div className="absolute left-1/2 top-full h-[24px] w-[2px] -translate-x-1/2 bg-[#363636] sm:h-[32px] lg:h-[44px]" />
          </div>
        ))}
        {markers.map((item) => (
          <div
            key={item.label}
            className="absolute inset-0 [--marker-radius:calc(110cqw_-_24px)] sm:[--marker-radius:calc(90cqw_-_32px)] lg:[--marker-radius:calc(75cqw_-_44px)]"
            style={{
              transform: `rotate(atan2(calc(${item.step} * min(18cqw, 220px)), var(--marker-radius)))`,
            }}
          >
            <div className="absolute -bottom-1 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1">
              <span className="text-[10px] font-semibold text-white sm:text-sm lg:text-lg">
                {item.label}
              </span>

              <span className="h-1 w-1 rounded-full bg-white sm:h-1.5 sm:w-1.5" />
            </div>
          </div>
        ))}
      </div>
      <div className="mycontainer relative z-10 flex flex-col items-center pb-30  pt-28 text-center sm:pb-52 sm:pt-32 lg:pb-64 lg:pt-40">
        <h1 className="mx-auto w-full max-w-[92cqw] text-balance text-[clamp(28px,8.5cqw,40px)] font-bold leading-tight text-white sm:max-w-[64cqw] sm:text-[clamp(30px,5cqw,48px)] lg:max-w-[min(64cqw,42rem)] lg:text-6xl">
          {copy.titleStart} <span className="lg:block">{copy.titleEnd}</span>
        </h1>

        <p className="mx-auto mt-4 max-w-2xl px-2 text-sm leading-relaxed text-white/85 sm:mt-5 sm:text-base lg:text-lg">
          {copy.description}
        </p>

        <Link
          href={appStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-[#FFFFFF4D] px-7 py-3 text-sm font-bold text-white transition-colors hover:bg-white/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-base"
        >
          {copy.cta}
        </Link>

        <div className="relative mt-7 flex w-[110%] max-w-[900px] justify-center sm:mt-8 sm:w-[75%] lg:mt-10 lg:w-[60%]">
          <Image
            src="/home-images/Build-Your-Dream-Car-With-AI.png"
            alt={copy.imageAlt}
            width={900}
            height={450}
            preload
            sizes="(max-width: 639px) 99vw, (max-width: 1023px) 68vw, 54vw"
            className="h-auto w-full"
          />
        </div>
      </div>
    </section>
  );
}
