"use client";
import React, { useEffect } from "react";
import Image from "next/image";
import AOS from "aos";
import "aos/dist/aos.css";

const legacyData = [
  {
    year: "DIGITIZE 1.0 (Mumbai, 2023)",
    desc: "Breakthrough debut",
    img: "/images/digi3.png",
    hei: "35",
    wid: "35",
  },
  {
    year: "DIGITIZE 2.0 (New Delhi, 2024)",
    desc: "Record-breaking participation",
    img: "/images/digi2.png",
    hei: "50",
    wid: "50",
  },
  {
    year: "DIGITIZE 3.0 (Sri Lanka, 2026)",
    desc: "Elevated in collaboration with CAD Sri Lanka & Heiler Pharmaceuticals",
    img: "/images/digi1.png",
    hei: "17",
    wid: "17",
  },
];

const OurLegacy = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="relative w-full py-16 bg-white text-gray-900">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 items-start gap-10 px-3 lg:px-8">
        <div className="grid grid-cols-2 gap-4" data-aos="fade-right">
          <div className="col-span-2">
            <Image
              src="/images/leg1.png"
              alt="Legacy main"
              width={600}
              height={400}
              className="rounded-lg shadow-lg w-full object-cover"
            />
          </div>
          <div data-aos="fade-up" data-aos-delay="200">
            <Image
              src="/images/leg2.png"
              alt="Legacy 1"
              width={300}
              height={200}
              className="rounded-lg shadow-md w-full h-[250px] md:h-[300px] lg:h-[280px] object-cover"
            />
          </div>
          <div data-aos="fade-up" data-aos-delay="400">
            <Image
              src="/images/leg3.png"
              alt="Legacy 2"
              width={300}
              height={200}
              className="rounded-lg shadow-md w-full h-[250px] md:h-[300px] lg:h-[280px] object-cover"
            />
          </div>
        </div>

        <div data-aos="fade-left">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Our Legacy</h2>
          <p className="text-gray-600 mb-8">
            Since 2018, DIGITIZE has defined the digital dentistry movement:
          </p>
          <div className="space-y-6">
            {legacyData.map((item, i) => (
              <div
                key={i}
                className="bg-gray-50 p-5 rounded-xl shadow hover:shadow-md transition"
                data-aos="fade-up"
                data-aos-delay={i * 200}
              >
                <div className="flex items-center justify-start gap-5">
                  <div className="border-2 bg-[#0071BD] border-[#0071BD] p-1 rounded-full w-14 h-14 flex items-center justify-center flex-shrink-0">
                    <Image
                      src={item.img}
                      alt="icon"
                      width={item.wid}
                      height={item.hei}
                      className="object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[21px] md:text-[25px] text-black ">
                      {item.year}
                    </h3>
                    <p className="text-gray-600">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurLegacy;
