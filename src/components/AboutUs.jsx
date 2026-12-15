import Image from 'next/image';

export default function AboutUs() {
  return (
    <section className="bg-[#111111] py-16 sm:py-18 lg:py-26">
      <div className="mycontainer">
        {/* Heading */}
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            About Us
          </h2>
          <p className="mt-2 text-base font-medium text-white sm:text-lg lg:text-xl">
            Discover new ways to imagine, customize, and build your dream car.
          </p>
        </div>

        {/* Content */}
        <div className="grid items-center gap-10 lg:grid-cols-2">
          {/* Text */}
          <div>
            <h3 className="text-2xl font-bold leading-snug text-white sm:text-3xl lg:text-4xl lg:leading-[1.6]">
              Car design is for anyone who loves cars
            </h3>

            <p className="mt-2 text-base leading-relaxed text-white/80 sm:text-lg lg:text-xl lg:leading-9">
              You shouldn’t need a design background to see what your dream car could look like. Carix gives you a place to try an idea before committing to a real-world build.
            </p>

            <p className="mt-2 text-base leading-relaxed text-white/80 sm:text-lg  lg:text-xl lg:leading-9">
              Whether you’re customizing a car you already own or imagining one from scratch, you can begin with a color, a set of rims, or a whole new look.
            </p>
          </div>

          {/* Image */}
          <Image
            src="/home-images/About-Us.png"
            alt="Red sports car"
            width={1000}
            height={760}
            className="h-auto w-full rounded-3xl"
          />
        </div>
      </div>
    </section>
  );
}