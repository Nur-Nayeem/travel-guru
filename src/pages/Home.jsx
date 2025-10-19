import React from "react";
import Navbar from "../components/Navbar/Navbar";

const Home = () => {
  return (
    <div className="bg-[url('/Rectangle1.png')] h-screen object-cover bg-no-repeat w-screen">
      <div className="w-full h-full bg-[#00000090]">
        <header className="my-container ">
          <Navbar />
        </header>
      </div>
    </div>
  );
};

export default Home;
