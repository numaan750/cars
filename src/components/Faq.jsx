"use client";

import { useState } from "react";
import Image from "next/image";
import { HiChevronDown } from "react-icons/hi";

const faqs = [
  {
    question: "What is Carix and how does it work?",
    answer:
      "Carix is an innovative AI-powered car builder and modifier app that allows you to bring your automotive imagination to life. Whether you want to create a completely new car design, customize an existing vehicle, experiment with different rims and colors.",
  },
  {
    question: "Can I create a car design from any photo?",
    answer:
      "Yes, you can upload a clear photo of any car and Carix will use it as the base for your new design.",
  },
  {
    question: "Can I design a car if I don’t own one?",
    answer:
      "Yes, you do not need to own a car. You can start from any car image or generate a design from your own idea.",
  },
  {
    question: "Can I customize any type of car?",
    answer:
      "Yes, Carix works with sedans, SUVs, sports cars, trucks and more, so you can customize almost any type of car.",
  },
  {
    question: "Can I save or share my car designs?",
    answer:
      "Yes, you can save your designs to your device and share them with friends or on social media.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="overflow-hidden bg-black pt-16 sm:pt-18 lg:pt-26">
      <div className="mycontainer">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Frequent Asked Question
          </h2>
          <p className="mt-2 text-base font-medium text-white sm:text-lg lg:text-xl">
            Find answers of common question about leafio
          </p>
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div className="block w-full">
            <div className="relative mx-auto w-full max-w-[280px] sm:max-w-[380px] md:max-w-[450px] lg:max-w-[520px]">
              <div className="absolute right-1/2 top-[12%] z-0 h-[200%] w-screen bg-[#1F1F1F] [clip-path:polygon(0_0,100%_0,100%_28.5%,0_calc(28.5%_+_25vw))]" />
              <div className="absolute right-[90%] top-[77%] z-[5] h-12 w-screen origin-right -rotate-[14deg] bg-[#FF0A45] xl:h-14" />
              <Image
                src="/home-images/Frequent-Asked-Question.png"
                alt="Car tyre"
                width={800}
                height={1000}
                className="relative z-10 h-auto w-full"
              />
            </div>
          </div>
          <div className="flex flex-col gap-3 lg:ml-auto lg:w-full lg:max-w-full">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={faq.question}
                  className="border-l-2 border-[#FFFFFF] bg-[#FFFFFF1A]"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start justify-between gap-4 px-4 py-5 text-left sm:px-6 lg:py-6"
                  >
                    <span className="text-base font-semibold text-white sm:text-lg lg:text-xl">
                      {index + 1}. {faq.question}
                    </span>
                    <HiChevronDown
                      className={`mt-1 shrink-0 text-2xl text-white transition-transform duration-300 ${
                        isOpen ? "rotate-0" : "rotate-180"
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-4 pb-6 text-sm leading-relaxed text-white/60 sm:px-6 sm:pl-12 sm:text-base lg:pb-8 lg:pl-14 lg:text-lg">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
