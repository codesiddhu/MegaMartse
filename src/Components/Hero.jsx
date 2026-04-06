import React from "react";
import { assets } from "../assets/assets";

function Hero() {
  return (
    <div className="flex flex-col sm:flex-row border border-gray-400">
      {/* Left Content */}
      <div className="flex flex-col justify-center gap-4 px-6 py-8 text-[#414141] sm:w-1/2">
        <div className="flex items-center gap-2">
          <span className="h-[2px] w-8 bg-[#414141] md:w-11"></span>
          <p className="text-sm font-medium md:text-base">
            OUR BESTSELLER
          </p>
        </div>

        <h1 className="text-3xl leading-relaxed sm:py-3 lg:text-5xl">
          Latest Arrivals
        </h1>

        <div className="flex items-center gap-2 cursor-pointer">
          <p className="text-sm font-semibold md:text-base">
            SHOP NOW
          </p>
        </div>
      </div>

      {/* Right Image */}
      <img
        src={assets.hero_img}
        alt="Latest arrivals"
        className="w-full sm:w-1/2 object-cover"
      />
    </div>
  );
}

export default Hero;