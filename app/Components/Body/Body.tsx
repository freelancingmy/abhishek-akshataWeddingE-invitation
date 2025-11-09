"use client";
import React from "react";

const Body = () => {
  const BACKGROUND_IMAGE_URL = "/Bodybg.png";

  return (
    <div className="relative min-h-screen flex flex-col justify-center items-center font-sans overflow-hidden">
      
      {/* Background Image - visible only in this component */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-500 ease-in-out"
        style={{ backgroundImage: `url('${BACKGROUND_IMAGE_URL}')` }}
        aria-label="Wedding background image"
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 text-center text-white px-6 py-12">
        <p className="text-lg sm:text-xl lg:text-2xl uppercase tracking-widest font-light mb-6">
          We're Getting Married!
        </p>

        <h1 className="font-serif text-7xl sm:text-8xl md:text-9xl font-extrabold leading-none mb-6 drop-shadow-lg">
          Abhishek & Akshata
        </h1>

        <p className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-wider mt-8 drop-shadow-md">
          23-11-2025
        </p>
      </div>
    </div>
  );
};

export default Body;
