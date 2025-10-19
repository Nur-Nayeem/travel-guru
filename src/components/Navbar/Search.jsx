import React from "react";

const Search = () => {
  return (
    <label className="w-full input opacity-100 outline-0 bg-[#f2f2f270] text-white text-lg border-2 border-white">
      <svg
        className="h-[1em]"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
      >
        <g
          strokeLinejoin="round"
          strokeLinecap="round"
          strokeWidth="2.5"
          fill="none"
          stroke="currentColor"
        >
          <circle cx="11" cy="11" r="8"></circle>
          <path d="m21 21-4.3-4.3"></path>
        </g>
      </svg>
      <input type="search" required placeholder="Search your Destination..." />
    </label>
  );
};

export default Search;
