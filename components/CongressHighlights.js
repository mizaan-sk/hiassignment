"use client";
import { useEffect } from "react";
import Image from "next/image";
import AOS from "aos";
import "aos/dist/aos.css";

const CongressHighlights = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const events = [
    {
      date: "5 March",
      title: "Arrival & optional cultural experiences",
    },
    {
      date: "6 March",
      title: "Hands-on workshops • Waterfront sports • Cocktail reception",
    },
    {
      date: "7 March",
      title:
        "Grand inauguration • Scientific sessions • Gala dinner with music, traditions, laser show & fireworks",
    },
    {
      date: "8 March",
      title: "Scientific sessions • Networking • Curated tour",
    },
  ];

  return (
    <section className="max-w-6xl mx-auto bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8" data-aos="fade-right">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-12">
              Congress Highlights
            </h2>
            <div className="relative">
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-blue-200"></div>
              <div className="space-y-8">
                {events.map((event, index) => (
                  <div
                    key={index}
                    className="relative flex items-start"
                    data-aos="fade-up"
                    data-aos-delay={index * 200}
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-white border-4 border-blue-500 rounded-full flex items-center justify-center relative z-10">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    </div>
                    <div className="ml-6 flex-1">
                      <h3 className="text-xl font-semibold text-blue-600 mb-2">
                        {event.date}
                      </h3>
                      <p className="text-gray-700 leading-relaxed">
                        {event.title}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div
            className="relative"
            data-aos="fade-left"
            data-aos-delay="400"
          >
            <div className="relative h-80 sm:h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/images/congimage.png"
                alt="Congress event with attendees at tables"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 13vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CongressHighlights;
