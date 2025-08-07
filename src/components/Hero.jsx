import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <div className="flex flex-col justify-center items-center px-6 md:px-24 lg:px-56 mt-16 space-y-6">
      <h1 className="font-extrabold text-[32px] sm:text-[40px] md:text-[50px] text-center leading-tight">
        <span className="text-[#f56551] block">
          Discover Your Next Adventure with AI:
        </span>
        Personalized Itineraries at Your Fingertips
      </h1>
      <p className="text-xl text-gray-500 text-center max-w-2xl">
        Your personal trip planner and travel curator, creating custom
        itineraries tailored to your interests and budget.
      </p>
      <Link to="/create-trip">
        <button className="text-white cursor-pointer bg-black px-6 py-3 rounded-full text-lg hover:bg-gray-800 transition">
          Get Started — It's Free
        </button>
      </Link>
    </div>
  );
};

export default Hero;
