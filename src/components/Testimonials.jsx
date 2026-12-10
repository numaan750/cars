import { FaStar, FaUserCircle } from 'react-icons/fa';

const reviews = [
  {
    name: 'James Miller',
    text: '“Carix is absolutely incredible! I can visualize my dream car in seconds. The AI customization feels incredibly realistic.”',
  },
  {
    name: 'Daniel Wilson',
    text: '“The AI car feature is amazing. It gives me endless inspiration and makes experimenting with new concepts so easy.”',
  },
  {
    name: 'Michael Carter',
    text: '“I tried different colors and rims on my car before buying anything. Carix saved me time and helped me decide with confidence.”',
  },
];

export default function Testimonials() {
  return (
    <section className="py-16 sm:py-18 lg:py-26">
      <div className="mycontainer">
        {/* Heading */}
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            What Our Users Says
          </h2>
          <p className="mt-2 text-base font-medium text-white sm:text-lg lg:text-xl">
            Discover how Carix makes car design more creative, exciting, and effortless.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 xl:gap-8">
          {reviews.map((review, index) => (
            <div
              key={review.name}
              className={`overflow-hidden rounded-3xl border-b-4 border-[#FF003C] bg-[#FF274B33] ${
                index === 2 ? 'md:col-span-2 xl:col-span-1' : ''
              }`}
            >
              {/* Top: icon, name, stars */}
              <div className="flex items-center justify-between gap-3 border-b border-white/20 px-4 py-4 sm:px-6 sm:py-5">
                <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                  <FaUserCircle className="shrink-0 text-4xl text-white/80 sm:text-5xl" />
                  <h3 className="truncate text-lg font-bold text-white sm:text-2xl xl:text-xl 2xl:text-2xl">
                    {review.name}
                  </h3>
                </div>

                <div className="flex shrink-0 gap-0.5 text-sm text-[#FFC800] sm:gap-1 sm:text-lg">
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                </div>
              </div>

              {/* Review text */}
              <p className="px-4 py-5 text-base leading-relaxed text-white/60 sm:px-6 sm:py-7 sm:text-lg sm:leading-9 xl:text-base xl:leading-8 2xl:text-xl 2xl:leading-9">
                {review.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}