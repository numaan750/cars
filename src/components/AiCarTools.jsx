import Image from "next/image";

const tools = [
  {
    title: "AI Car Design",
    description: "Generate unique car designs from your ideas using AI.",
    image: "/home-images/AI-Car-Design.png",
  },
  {
    title: "AI Crash Effect",
    description: "Add realistic crash damage and accident effects to any car.",
    image: "/home-images/AI-Crash-Effect.png",
  },
  {
    title: "Rim Design",
    description: "Try stylish rims and wheel styles in seconds.",
    image: "/home-images/Rim-Design.png",
  },
  {
    title: "Color Change",
    description: "Change your car’s color instantly with AI.",
    image: "/home-images/Color-Change.png",
  },
  {
    title: "Replace & Modify",
    description:
      "Replace parts & customize your car, from bumpers to spoilers.",
    image: "/home-images/Replace-Modify.png",
  },
  {
    title: "AI Robo Car",
    description: "Turn any car into a futuristic robo car effortlessly.",
    image: "/home-images/AI-Robo-Car.png",
  },
];

export default function AiCarTools() {
  return (
    <section className="pb-16 sm:pb-18 lg:pb-26 pt-10">
      <div className="mycontainer">
        {/* Heading */}
        <div className="mx-auto mb-8 max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Powerful AI Car Tools
          </h2>
          <p className="mt-2 text-base font-medium text-white sm:text-lg lg:text-xl">
            Everything you need to design, modify and experiment with cars using
            AI.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {tools.map((tool) => (
            <div
              key={tool.title}
              className="rounded-3xl bg-gradient-to-t from-[#FFFFFF33] via-[#FFFFFF15] to-[#FFFFFF00] p-4 pb-6 text-center sm:p-5 sm:pb-8 lg:p-6 lg:pb-8"
            >
              <Image
                src={tool.image}
                alt={tool.title}
                width={600}
                height={600}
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
