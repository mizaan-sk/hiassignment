"use client";
import { useEffect } from "react";
import Image from "next/image";
import AOS from "aos";
import "aos/dist/aos.css";

const features = [
  {
    title: "Global Faculty",
    description: "Learn from the pioneers shaping digital dentistry",
  },
  {
    title: "Digital Innovation",
    description: "Explore cutting-edge technologies & workflows",
  },
  {
    title: "High-Value Networking",
    description: "Connect with leaders, innovators, and decision-makers",
  },
  {
    title: "Unforgettable Evenings",
    description: "Gala nights, sports, and cultural immersion by the ocean",
  },
];

const images = [
  "/images/wa1.png",
  "/images/wa2.png",
  "/images/wa3.png",
  "/images/wa4.png",
];

export default function WhyAttendSection() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="relative py-20 px-6 text-white overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/why_attend_bg.png"
          alt="Background"
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-start mb-12" data-aos="fade-down">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Attend?</h2>
          <p className="text-lg text-start md:text-[20px] text-gray-200">
            Because dentistry’s digital revolution demands more than lectures, it demands experiences.
          </p>
          <hr className="text-white/30 mt-7 " />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {features.map((item, index) => (
            <div
              key={index}
              className="border border-white/30 rounded-[20px] px-5 py-8 text-start hover:bg-white/10 transition"
              data-aos="fade-up"
              data-aos-delay={index * 150}
            >
              <h3 className="text-[18px] font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-gray-200">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {images.map((img, index) => (
            <div
              key={index}
              className="relative w-full h-64 rounded-[20px] overflow-hidden shadow-lg"
              data-aos="zoom-in"
              data-aos-delay={index * 200}
            >
              <Image
                src={img}
                alt={`Why Attend Image ${index + 1}`}
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
