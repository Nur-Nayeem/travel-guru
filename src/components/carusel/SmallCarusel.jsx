import React, { useRef, useEffect, useState } from "react";
import sajek from "../../assets/Sajek.png";
import sreemongol from "../../assets/Sreemongol.png";
import sundorbon from "../../assets/sundorbon.png";

const smallImages = [
  { name: "Sajek", image: sajek },
  { name: "Sreemongol", image: sreemongol },
  { name: "Sundorbon", image: sundorbon },
  { name: "Sajek", image: sajek },
  { name: "Sreemongol", image: sreemongol },
  { name: "Sundorbon", image: sundorbon },
];

const SmallCarusel = ({ currentSlide }) => {
  const [slideWidth, setSlideWidth] = useState(0);
  const slideRef = useRef(null);

  // Dynamically calculate each slide width
  useEffect(() => {
    if (slideRef.current) {
      setSlideWidth(slideRef.current.offsetWidth);
      const handleResize = () => setSlideWidth(slideRef.current.offsetWidth);
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }
  }, []);

  const visibleIndex = currentSlide % smallImages.length;

  return (
    <div className="w-11/12 lg:w-2/3 xl:w-1/2 overflow-hidden absolute right-0 top-[440px] sm:top-96 xl:top-60 z-50">
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{
          transform: `translateX(-${currentSlide * slideWidth}px)`,
        }}
      >
        {smallImages.map((data, index) => {
          const isActive = index === visibleIndex;
          return (
            <div
              ref={index === 0 ? slideRef : null}
              key={index}
              className={`relative w-[200px] sm:w-[300px] xl:w-[350px] h-[300px] sm:h-[380px] xl:h-[450px] mr-5 sm:mr-10 flex-shrink-0 rounded-3xl border-[#FBBC04] ${
                isActive ? "border-4" : "border-0"
              }`}
            >
              <img
                src={data.image}
                alt={data.name}
                className="h-full w-full object-cover rounded-3xl"
              />
              <h1 className="absolute bottom-6 text-white text-2xl sm:text-3xl left-4">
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
