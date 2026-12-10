"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { HiArrowLeft, HiArrowRight } from "react-icons/hi";

const cars = [
  {
    src: "/home-images/Discover-Your-Next-Dream-Car-1.png",
    alt: "Blue sports car",
  },
  { src: "/home-images/Discover-Your-Next-Dream-Car.png", alt: "Red supercar" },
  {
    src: "/home-images/Discover-Your-Next-Dream.png",
    alt: "Yellow off-road SUV",
  },
];

export default function DreamCars() {
  const [current, setCurrent] = useState(1);
  const [direction, setDirection] = useState(0);

  const total = cars.length;

  const goPrev = () => setDirection((prev) => prev || -1);
  const goNext = () => setDirection((prev) => prev || 1);

  useEffect(() => {
    if (direction !== 0) {
      const timer = setTimeout(() => {
        setCurrent((prev) => prev + direction);
        setDirection(0);
      }, 350);

      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      setDirection(1);
    }, 3000);

    return () => clearTimeout(timer);
  }, [current, direction]);

  return (
    <section className="pt-16 sm:pt-18 lg:pt-26">
      <div className="mycontainer">
        {/* Heading */}
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Discover Your Next Dream Car
          </h2>
          <p className="mt-2 text-base font-medium text-white sm:text-lg lg:text-xl">
            Discover stunning AI-generated car designs and find inspiration for
            your next custom build.
          </p>
        </div>

        {/* Images + arrows */}
        <div className="relative mx-auto flex w-[95%] items-center justify-between">
          <div className="relative w-full overflow-hidden">
            <div className="mx-auto aspect-[800/1087] w-full sm:w-[36%]" />

            {[-2, -1, 0, 1, 2].map((offset) => {
              const virtualIndex = current + offset;
              const carIndex = ((virtualIndex % total) + total) % total;
              const position = offset - direction;

              const desktopLeft =
                position === 0
                  ? 32
                  : position < 0
                    ? (position + 1) * 32
                    : 70 + (position - 1) * 32;

              return (
                <div
                  key={virtualIndex}
                  style={{
                    "--mobile-left": `${position * 100}%`,
                    "--desktop-left": `${desktopLeft}%`,
                  }}
                  className={`absolute top-1/2 -translate-y-1/2 left-[var(--mobile-left)] sm:left-[var(--desktop-left)] w-full ${position === 0 ? "sm:w-[36%]" : "sm:w-[30%]"} ${
                    direction !== 0
                      ? "transition-[left,width] duration-[350ms] ease-in-out motion-reduce:transition-none"
                      : "transition-none"
                  }`}
                >
                  <Image
                    src={cars[carIndex].src}
                    alt={cars[carIndex].alt}
                    width={800}
                    height={1087}
                    loading="eager"
                    className="h-auto w-full rounded-2xl lg:rounded-3xl"
                  />
                </div>
              );
            })}
          </div>
          {/* Left arrow */}
          <button
            onClick={goPrev}
            aria-label="Previous car"
            className="absolute left-0 z-10 top-1/2 flex h-12 w-12 -translate-x-[45%] -translate-y-1/2 items-center justify-center rounded-full border-4 border-black bg-[#333333] text-white transition-colors hover:bg-[#4d4d4d] sm:left-0 sm:-translate-x-1/2 sm:h-14 sm:w-14 lg:h-20 lg:w-20 lg:border-[6px]"
          >
            <HiArrowLeft className="text-2xl lg:text-4xl" />
          </button>

          {/* Right arrow */}
          <button
            onClick={goNext}
            aria-label="Next car"
            className="absolute right-0 z-10 top-1/2 flex h-12 w-12 translate-x-[45%] -translate-y-1/2 items-center justify-center rounded-full border-4 border-black bg-[#333333] text-white transition-colors hover:bg-[#4d4d4d] sm:right-0 sm:translate-x-1/2 sm:h-14 sm:w-14 lg:h-20 lg:w-20 lg:border-[6px]"
          >
            <HiArrowRight className="text-2xl lg:text-4xl" />
          </button>
        </div>
      </div>
    </section>
  );
}
