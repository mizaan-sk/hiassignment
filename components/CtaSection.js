"use client";
import React, { useEffect } from "react";
import Image from "next/image";
import AOS from "aos";
import "aos/dist/aos.css";

const CtaSection = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="max-w-6xl mx-auto pt-16 md:pt-32 lg:pt-[220px] mb-16 md:mb-[100px] relative w-full py-2 md:py-16 px-4 md:px-2">
      <div className="absolute inset-0 -z-10 mx-4 md:mx-0">
        <Image
          src="/images/ctabg.png"
          alt="Be Part of the Movement"
          fill
          priority
          className="object-cover rounded-xl md:rounded-2xl"
        />
        <div className="absolute inset-0  rounded-xl md:rounded-2xl md:bg-transparent"></div>
      </div>

      <div className="max-w-6xl mx-auto px-6 lg:px-12 flex flex-col items-center md:items-start justify-center md:justify-between min-h-[400px] md:min-h-[300px]">
        <div
          className="text-white max-w-lg text-center md:text-left"
          data-aos="fade-up"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 leading-tight">
            Be Part of the Movement
          </h2>
          <ul className="space-y-3 mb-8 text-base sm:text-lg">
            <li
              className="flex items-center justify-center md:justify-start gap-2"
              data-aos="fade-right"
              data-aos-delay="200"
            >
              <span>🚀</span>
              <span>The next wave of dentistry starts here.</span>
            </li>
            <li
              className="flex items-center justify-center md:justify-start gap-2"
              data-aos="fade-right"
              data-aos-delay="400"
            >
              <span>✅</span>
              <span>Seats are limited — secure yours today.</span>
            </li>
          </ul>
          <div
            className="flex flex-col sm:flex-row gap-4 items-center justify-center md:justify-start"
            data-aos="fade-up"
            data-aos-delay="600"
          >
            <button className="w-full sm:w-auto px-6 py-3 bg-[#93D4FF] hover:bg-[#41aca4] text-black rounded-lg shadow-md transition-colors font-medium">
              Register Now →
            </button>
            <button className="w-full sm:w-auto px-6 py-3 bg-[#47c9be] text-black rounded-lg shadow-md hover:bg-gray-100 transition-colors font-medium">
              Download Brochure →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
