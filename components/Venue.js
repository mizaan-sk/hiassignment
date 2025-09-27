"use client";
import { useEffect } from "react";
import Image from "next/image";
import AOS from "aos";
import "aos/dist/aos.css";

const Venue = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="max-w-6xl mx-auto bg-gray-50 p-3 md:p-8 rounded-lg">
      <div className="flex items-start justify-start flex-col lg:flex-row lg:items-center gap-8">
        <div className="flex-1" data-aos="fade-right">
          <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-2">
            Venue & Stay
          </h2>
          <h3 className="text-[20px] text-blue-600 mb-6">
            Taj Bentota Resort & Spa, Sri Lanka
          </h3>
          <hr className="text-gray-400 -mt-4 mb-4" />
          <p className="text-gray-600 mb-2 md:mb-6">All packages include:</p>
          <ul className="space-y-4 text-lg text-gray-200">
            {[
              "Access to workshops & scientific sessions",
              "Gala dinner & meals",
              "Cultural and leisure activities",
            ].map((item, idx) => (
              <li
                key={idx}
                className="flex text-black items-start"
                data-aos="fade-up"
                data-aos-delay={idx * 200}
              >
                <span className="text-white bg-[#0071BD] flex items-center justify-center py-[1.5px] px-[5px] mt-[3px] font-medium text-[10px] rounded-full mr-2">
                  ✔
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex-1 w-full" data-aos="fade-left">
          <div className="relative w-full h-84 lg:h-full lg:aspect-[3/2] rounded-lg overflow-hidden">
            <Image
              src="/images/venue_bg.png"
              alt="Taj Bentota Resort & Spa - Pool view with palm trees and tropical setting"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Venue;
