import React, { useState } from "react";
import Navbar from "../components/Navbar/Navbar";
import Carusel from "../components/carusel/Carusel";
import SmallCarusel from "../components/carusel/SmallCarusel";

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  return (
    <div>
      <header className="my-container ">
        <Navbar />
      </header>
      <main>
        <Carusel
          currentSlide={currentSlide}
          setCurrentSlide={setCurrentSlide}
        />
        <SmallCarusel
          currentSlide={currentSlide}
          setCurrentSlide={setCurrentSlide}
        />
      </main>
    </div>
  );
};

export default Home;
