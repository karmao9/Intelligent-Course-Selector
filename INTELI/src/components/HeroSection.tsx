import React from "react";
import Image from "next/image";
import Stats from "./Stats";

const HeroSection = () => {
  return (
    <section className="relative flex flex-col-reverse md:flex-row items-center justify-between px-8 py-12 md:py-20 bg-[url('/background.png')] bg-cover bg-center rounded-[30px] overflow-hidden">
      {/* Left Section */}
      <div className="flex-1 flex flex-col items-start max-w-xl z-10">
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-black mb-6">
          Not Sure What to Study? We’ve Got You.
        </h1>
        <p className="text-gray-700 text-lg mb-8">
          Find the Right Course with AI-Powered Guidance<br />
          Take the guesswork out of choosing a university path. Our smart system analyzes your interests, strengths, and goals to recommend the courses that fit you best.
        </p>
        <button className="bg-orange-500 text-white px-8 py-3 rounded-full font-semibold text-lg shadow transition hover:bg-orange-600 focus:outline-none mb-6">
          Get Started
        </button>
        <Stats />
      </div>
      {/* Right Section: Illustration */}
      <div className="flex-1 flex justify-center items-center mb-10 md:mb-0 z-10">
        <Image
          src="/illustration.png"
          alt="Course Recommendation Illustration"
          width={840}
          height={1040}
          className="rounded-[30px] object-contain"
          priority
        />
      </div>
      {/* Optional: Overlay for better text readability */}
      <div className="absolute inset-0 bg-white/40 pointer-events-none rounded-[30px]" />
    </section>
  );
};

export default HeroSection;