"use client";
import { useEffect } from "react";
import Image from "next/image";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Banner() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="relative w-full h-[90vh] text-white overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/Banner_Image.png"
          alt="Digital Dentistry Banner"
          fill
          priority
          className="object-cover object-center"
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 py-12 h-full flex items-center">
        <div className="max-w-2xl flex flex-col gap-4 w-full">
          <p
            className="text-[30px] sm:text-[28px] xs:text-[22px] font-medium text-gray-300"
            data-aos="fade-right"
          >
            Rebooting Dentistry Digitally
          </p>
          <h1
            className="text-[33px] sm:text-4xl xs:text-2xl font-bold leading-tight break-words"
            data-aos="fade-left"
          >
            DIGITIZE 3.0 | International <br />
            Congress on Digital Dentistry
          </h1>

          <div
            className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 mt-3"
            data-aos="fade-up"
          >
            <div className="flex items-center gap-2">
              <CalendarDays className="w-5 h-5 text-red-400" />
              <span className="text-[22px] sm:text-[22px] xs:text-[18px]">
                6–8 March 2026
              </span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-red-400" />
              <span className="text-[22px] sm:text-[22px] xs:text-[18px]">
                Taj Bentota Resort & Spa, Sri Lanka
              </span>
            </div>
          </div>

          <div
            className="flex flex-col sm:flex-row gap-3 mt-4 w-full"
            data-aos="fade-right"
          >
            <button className="bg-[#ED4545] hover:bg-red-600 px-6 py-2 rounded text-white font-medium transition flex items-center justify-center gap-2 w-full sm:w-auto">
              Register Now
              <ArrowRight className="w-4 h-4" />
            </button>
            <button className="bg-[#A8FEF8] hover:bg-blue-600 px-6 py-2 rounded text-black font-medium transition flex items-center justify-center gap-2 w-full sm:w-auto">
              Download Brochure
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div
            className="flex flex-col sm:flex-row items-center gap-3 mt-6 text-center sm:text-left"
            data-aos="fade-up"
          >
            <span className="text-[25px] sm:text-[25px] xs:text-[20px] font-extralight">
              In Collaboration With
            </span>
            <div className="hidden sm:block h-8 w-px bg-white/50"></div>
            <div className="flex gap-4 justify-center sm:justify-start items-center">
              <Image
                src="/images/white_logo.png"
                alt="CAD Logo"
                width={50}
                height={50}
                className="object-contain"
              />
              <Image
                src="/images/heiler_logo.png"
                alt="Heiler Logo"
                width={45}
                height={45}
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
