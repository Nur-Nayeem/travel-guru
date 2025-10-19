import React from "react";
import sajek from "../../assets/Sajek.png";
import sreemongol from "../../assets/Sreemongol.png";
import sundorbon from "../../assets/sundorbon.png";

const smallImages = [
  {
    name: "Sajek",
    image: sajek,
  },
  {
    name: "Sreemongol",
    image: sreemongol,
  },
  { name: "Sundorbon", image: sundorbon },
];

const getTranslateClass = (index) => {
  // Tailwind doesn't support arbitrary dynamic translate-x with percentage,
  // so we define fixed classes for each index.
  const classes = {
    // 0: "translate-x-0",
    1: "-translate-x-[250px] sm:-translate-x-[350px]",
    2: "-translate-x-[525px] sm:-translate-x-[750px]",
    3: "-translate-x-[775px] sm:-translate-x-[1150px]",
  };
  return classes[index] || "translate-x-0";
};

const SmallCarusel = ({ currentSlide }) => {
  const visibleIndex = currentSlide % smallImages.length;
  return (
    <div className="w-11/12 lg:w-2/3 xl:w-1/2 overflow-hidden absolute right-0 top-96 xl:top-60 z-50">
      <div
        className={`flex transition-transform duration-500 ease-in-out ${getTranslateClass(
          currentSlide
        )}`}
        // style={{ transform: `translateX(-${currentSlide * 45}%)` }}
      >
        {smallImages.map((data, index) => {
          const isActive = index === visibleIndex;
          return (
            <div
              key={index}
              className={`relative w-[250px] h-[350px] xl:w-[350px] xl:h-[500px] mr-5 sm:mr-10 flex-shrink-0 rounded-3xl border-[#FBBC04] ${
                isActive ? " border-4 " : "border-0"
              }`}
            >
              <img
                src={data.image}
                alt={`Slide ${index}`}
                className="h-full w-full rounded-3xl"
              />
              <h1 className="absolute bottom-6 text-white text-3xl left-4">
                {data.name}
              </h1>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SmallCarusel;
