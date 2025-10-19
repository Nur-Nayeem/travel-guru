import React, { useState } from "react";
import { IoSearch } from "react-icons/io5";
import Search from "./Search";
import { FaBars } from "react-icons/fa";
// import logoBlack from "../../assets/logo.png";
import logoWhite from "../../assets/logo-white.png";

const Navbar = () => {
  const [showSearch, setShowSearch] = useState(false);
  return (
    <div className="flex justify-between items-center py-8 text-white relative z-50">
      <div className="flex items-center gap-1.5">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="lg:hidden">
            <FaBars />
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            <li>
              <a>Item 1</a>
            </li>
            <li>
              <a>Item 2</a>
            </li>
            <li>
              <a>Item 3</a>
            </li>
          </ul>
        </div>
        <figure className="h-11">
          <img className="w-full h-full " src={logoWhite} alt="Travel Guru" />
        </figure>
      </div>
      <div className="hidden sm:block">
        <Search />
      </div>

      <div
        className={`absolute top-20 block w-[calc(100vw-64px)] left-8 ${
          showSearch ? "block sm:hidden" : "hidden"
        }`}
      >
        <Search />
      </div>
      <div className="flex items-center">
        <div
          onClick={() => setShowSearch(!showSearch)}
          className="text-2xl sm:hidden mr-2"
        >
          <IoSearch />
        </div>
        <ul className="hidden lg:flex menu menu-horizontal px-2 text-xl ">
          <li>
            <a>News</a>
          </li>
          <li>
            <a>Destination</a>
          </li>
          <li>
            <a>Blog</a>
          </li>
          <li>
            <a>Contact</a>
          </li>
        </ul>
        <a className="btn">Button</a>
      </div>
    </div>
  );
};

export default Navbar;
