"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import AOS from "aos";
import "aos/dist/aos.css";

const images = [
  "/images/sl1.png",
  "/images/sl2.png",
  "/images/sl3.png",
];

const MeetSection = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full py-16  text-white overflow-hidden">
      {/* Background Image */}
       <div className="absolute inset-0 -z-10">
    <Image
      src="/images/meet_bg.png"
      alt="Background"
      fill
      priority
      className="object-cover object-center " 
    />
  </div>

  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-10 px-6 lg:px-16 relative z-10">  {/* Left Content */}
        <div data-aos="fade-right">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Who Will You Meet?
          </h2>
          <hr className="text-gray-400 pb-3 -mt-3"/>
          <ul className="space-y-4 text-lg text-gray-200">
            <li className="flex items-start">
              <span className="text-white border border-2-white flex items-center justify-center py-[1.5px] px-[5px] mt-[3px] font-medium text-[10px] rounded-full mr-2">✔</span>
              Visionary dental practitioners & specialists
            </li>
            <li className="flex items-start">
              <span className="text-white border border-2-white flex items-center justify-center py-[1.5px] px-[5px] mt-[3px] font-medium text-[10px] rounded-full mr-2">✔</span>
              Students and young professionals eager to grow
            </li>   
            <li className="flex items-start">
              <span className="text-white border border-2-white flex items-center justify-center py-[1.5px] px-[5px] mt-[3px] font-medium text-[10px] rounded-full mr-2">✔</span>
              Innovators, technologists & global manufacturers
            </li>
            <li className="flex items-start">
              <span className="text-white border border-2-white flex items-center justify-center py-[1.5px] px-[5px] mt-[3px] font-medium text-[10px] rounded-full mr-2">✔</span>
              Trade partners and industry leaders shaping tomorrow
            </li>
          </ul>
        </div>

        {/* Right Slider */}
        <div
          className="relative w-full flex justify-center"
          data-aos="fade-left"
        >
          <div className="w-[90%] md:w-[80%] overflow-hidden rounded-xl shadow-lg">
            <Image
              src={images[current]}
              alt={`Event Slide ${current + 1}`}
              width={600}
              height={400}
              priority
              className="w-full h-full object-cover transition-all duration-700 ease-in-out"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default MeetSection;
