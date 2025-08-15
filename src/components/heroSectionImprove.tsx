import { CONTENT_DATA } from "@/constants";
import React, { useState } from "react";

const slidesData = [
  {
    title: "Home",
    bg: "https://s3-us-west-2.amazonaws.com/s.cdpn.io/769286/lake-macquarie-71208_1920.jpg",
  },
  {
    title: "arjun",
    bg: "https://s3-us-west-2.amazonaws.com/s.cdpn.io/769286/lake-macquarie-71208_1920.jpg",
  },
  {
    title: "About",
    bg: "https://s3-us-west-2.amazonaws.com/s.cdpn.io/769286/beach-2089959_1280.jpg",
  },
  {
    title: "Work",
    bg: "https://s3-us-west-2.amazonaws.com/s.cdpn.io/769286/forest-208517_1280.jpg",
  },
  {
    title: "Contact",
    bg: "https://s3-us-west-2.amazonaws.com/s.cdpn.io/769286/lake-696098_1920.jpg",
  },
];

const HeroSectionImprove = () => {
  const [hoverIndex, setHoverIndex] = useState(null);

  return (
    <div className="flex h-screen bg-white font-sans w-full">
      {/* Right Section */}
      <div className="w-full flex overflow-hidden ">
        {CONTENT_DATA.HOME.LANDING_IMAGES.map((slide, index) => (
          <div
            key={slide.index}
            className={`min-w-0 bg-cover bg-center cursor-pointer transition-all duration-500 relative  top-0 ${
              hoverIndex === index 
                ? "flex-[3] z-10" 
                : "flex-1 z-[1]"
            }`}
            style={{
              backgroundImage: ` url(${slide.src})`,
            }}
            onMouseEnter={() => setHoverIndex(index)}
            onMouseLeave={() => setHoverIndex(null)}
          >
            <div
              className={`text-white text-center transition-all duration-500 relative ${
                hoverIndex === index 
                  ? "top-[10%] text-4xl" 
                  : "top-[10%] text-2xl"
              }`}
            >
              {slide.name}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeroSectionImprove;