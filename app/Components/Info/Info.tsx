"use client";
import React from "react";

const CoupleInfo = () => {
  return (
    <section className="bg-white pt-10 sm:pt-16 pb-20 sm:pb-32">

      {/* Groom Card */}
      <div className="flex justify-start w-full px-4 py-10">
        <div className="relative bg-[#8B4513] w-full max-w-sm rounded-2xl shadow-2xl text-white flex flex-col items-center py-20 px-6 overflow-visible">
          
          {/* Groom Image */}
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 sm:left-80 sm:-right-10 w-44 h-44 sm:w-72 sm:h-72 overflow-hidden border-4 border-white shadow-xl rounded-tl-3xl rounded-br-3xl">
            <img
              src="/ABPbg.jpeg"
              alt="Abhishek Patil"
              className="w-full h-full object-cover"
              onError={(e) =>
                (e.currentTarget.src =
                  "https://placehold.co/224x224/CCCCCC/333333?text=Photo")
              }
            />
          </div>

          {/* Groom Name */}
          <h6 className="font-serif text-3xl sm:text-5xl font-extrabold mt-44 sm:mt-48 mb-2 text-center uppercase tracking-wide">
            Abhishek 
          </h6>

          {/* Groom Role */}
          <p className="text-sm uppercase opacity-80">The Groom</p>
        </div>
      </div>

      {/* Bride Card */}
      <div className="flex justify-end w-full px-4 py-10 -mt-10 sm:-mt-20">
        <div className="relative bg-[#8B4513] w-full max-w-sm rounded-2xl shadow-2xl text-white flex flex-col items-center py-20 px-6 overflow-visible">
          
          {/* Bride Image */}
          <div className="absolute -top-10 right-1/2 translate-x-1/2 sm:right-auto sm:-left-50 w-44 h-44 sm:w-72 sm:h-72 overflow-hidden border-4 border-white shadow-xl rounded-tr-3xl rounded-bl-3xl">
            <img
              src="/AKTBG.png"
              alt="Akshta"
              className="w-full h-full object-cover"
              onError={(e) =>
                (e.currentTarget.src =
                  "https://placehold.co/224x224/CCCCCC/333333?text=Photo")
              }
            />
          </div>

          {/* Bride Name */}
          <h6 className="font-serif text-3xl sm:text-5xl font-extrabold mt-44 sm:mt-48 mb-2 text-center uppercase tracking-wide">
            Akshata 
          </h6>

          {/* Bride Role */}
          <p className="text-sm uppercase opacity-80">The Bride</p>
        </div>
      </div>

    </section>
  );
};

export default CoupleInfo;
