"use client";
import { useEffect } from "react";
import Image from "next/image";
import React from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function WelcomeSection() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const features = [
    {
      icon: "/images/w1.png",
      text: "Hands-on workshops showcasing the latest digital workflows",
    },
    {
      icon: "/images/w2.png",
      text: "Live cases and keynotes from world-renowned experts",
    },
    {
      icon: "/images/w3.png",
      text: "Networking opportunities with 200–300 delegates and trade partners",
    },
    {
      icon: "/images/w4.png",
      text: "Cultural evenings, gala dinner, and beachside leisure",
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 py-12 flex flex-col lg:items-start items-center lg:flex-row gap-6">
      <div
        className="lg:w-1/2 flex lg:items-start items-center flex-col gap-4"
        data-aos="fade-right"
      >
        <p className="text-blue-600 font-medium">About the Congress</p>
        <h2 className="text-3xl text-black lg:text-4xl font-bold">
          Welcome to the future of dentistry
        </h2>
        <p className="text-gray-400 text-[15px] lg:items-start items-center">
          DIGITIZE 3.0 is not just another congress — it is a global stage where
          science, innovation, and collaboration converge.
        </p>
        <div className="mt-1">
          <Image
            src="/images/Welcome_Image.png"
            alt="Digital Dental Forum"
            width={500}
            height={300}
            className="rounded-lg"
          />
        </div>
      </div>

      <div
        className="lg:w-1/2 flex flex-col gap-7 md:mt-12"
        data-aos="fade-left"
      >
        <p className="text-gray-400">Here’s what awaits you:</p>
        {features.map((feature, index) => (
          <div
            key={index}
            className="flex items-start gap-4"
            data-aos="fade-up"
            data-aos-delay={index * 150}
          >
            <div className="border-2 border-[#0071BD] rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">
              <Image
                src={feature.icon}
                alt="icon"
                width={16}
                height={16}
                className="object-contain"
              />
            </div>
            <p className="text-black md:text-[19px]">{feature.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
