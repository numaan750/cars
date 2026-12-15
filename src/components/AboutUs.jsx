import Image from 'next/image';

export default function AboutUs({ copy }) {
  return (
    <section className="bg-[#111111] py-16 sm:py-18 lg:py-26">
      <div className="mycontainer">
        {/* Heading */}
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            {copy.title}
          </h2>
          <p className="mt-2 text-base font-medium text-white sm:text-lg lg:text-xl">
            {copy.description}
          </p>
        </div>

        {/* Content */}
        <div className="grid items-center gap-10 lg:grid-cols-2">
          {/* Text */}
          <div>
            <h3 className="text-2xl font-bold leading-snug text-white sm:text-3xl lg:text-4xl lg:leading-[1.6]">
              {copy.subheading}
            </h3>

            <p className="mt-2 text-base leading-relaxed text-white/80 sm:text-lg lg:text-xl lg:leading-9">
              {copy.paragraphs[0]}
            </p>

            <p className="mt-2 text-base leading-relaxed text-white/80 sm:text-lg  lg:text-xl lg:leading-9">
              {copy.paragraphs[1]}
            </p>
          </div>

          {/* Image */}
          <Image
            src="/home-images/About-Us.png"
            alt={copy.imageAlt}
            width={1000}
            height={760}
            sizes="(max-width: 1023px) 90vw, 45vw"
            className="h-auto w-full rounded-3xl"
          />
        </div>
      </div>
    </section>
  );
}
