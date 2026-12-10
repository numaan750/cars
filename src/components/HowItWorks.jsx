import Image from 'next/image';

const steps = [
  {
    step: 'Step 1',
    title: 'Upload Your Car Image',
    description:
      'Start by uploading a clear image of your car. This image will serve as the foundation for your design',
    position: 'lg:ml-16 xl:ml-28',
  },
  {
    step: 'Step 2',
    title: 'Choose Your Design Feature',
    description:
      'Select the features you want to apply. You can customize the body style, color, wheels, and other details.',
    position: 'lg:ml-0',
  },
  {
    step: 'Step 3',
    title: 'Generate Your Car Design',
    description:
      'Click ‘Generate’ to instantly create a realistic car design based on your uploaded image and selected features.',
    position: 'lg:ml-16 xl:ml-28',
  },
];

export default function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-[#111111] py-16 sm:py-18 lg:py-26">
      {/* Background: red block aur black triangle (sirf bari screen par) */}
      <div className="pointer-events-none absolute right-0 top-0 hidden h-[73%] w-[44%] bg-[#E32A2F] lg:block" />
      <div className="pointer-events-none absolute bottom-0 right-0 hidden h-full w-full bg-black [clip-path:polygon(53%_73%,100%_73%,100%_100%)] lg:block" />

      <div className="mycontainer relative z-10">
        {/* Heading */}
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            How the Magic Happens
          </h2>
          <p className="mt-2 text-base font-medium text-white sm:mt-2 sm:text-lg lg:text-xl">
            Turn your car ideas into stunning designs in a few simple steps
          </p>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-0">
          {/* Left side: cards */}
          <div className="flex flex-col gap-6 lg:gap-14">
            {steps.map((item) => (
              <div
                key={item.step}
                className={`w-full rounded-2xl bg-gradient-to-r from-[#FFFFFF4D] via-[#FFFFFF2D] to-transparent p-5 sm:p-6 lg:max-w-[560px] lg:p-7 ${item.position}`}
              >
                <span className="inline-block rounded-full bg-[#FF003C] px-4 py-2 text-xs font-semibold text-white sm:text-sm">
                  {item.step}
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
              alt="Car design preview"
              width={1000}
              height={800}
              className="mx-auto h-auto w-full max-w-[700px] lg:max-w-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}