import Link from 'next/link';
import Image from 'next/image';
import { FaApple } from 'react-icons/fa';
import { getAppStoreUrl } from '@/lib/markets';

export default function AboutApp({ copy, locale = 'en' }) {
  const appStoreUrl = getAppStoreUrl(locale);

  return (
    <section className="bg-[#111111] py-16 sm:py-18 lg:py-26">
      <div className="mycontainer">
        {/* Heading */}
        <div className="mx-auto max-w-[850px] text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            {copy.title}
          </h2>
          <p className="mt-2 text-base font-medium leading-relaxed text-white sm:text-lg lg:text-xl lg:leading-9">
            {copy.description}
          </p>
        </div>

        {/* Choose platform */}
        <div className="mt-2 text-center">
          <h3 className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
            {copy.platform}
          </h3>

          <Link
            href={appStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={copy.downloadLabel}
            className="mt-6 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#FFFFFF4D] px-5 py-[11px] text-sm font-semibold text-white transition-colors hover:bg-white/40 sm:mt-8 lg:px-[30px] lg:py-3.5 lg:text-[15px]"
          >
            <FaApple className="text-lg lg:text-xl" />
            {copy.cta}
          </Link>
        </div>

        {/* Cars image */}
        <Image
          src="/home-images/About-App.png"
          alt={copy.imageAlt}
          width={1400}
          height={450}
          sizes="90vw"
          className="mt-10 h-auto w-full"
        />
      </div>
    </section>
  );
}
