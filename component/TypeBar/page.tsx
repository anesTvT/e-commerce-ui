"use client";
import React, { useState } from "react";
import TypesItems from "./TypesItems/page"; // Import your items component
import Link from "next/link";

const categories = [
  "All",
  "T-shirt",
  "Shoes",
  "Accessories",
  "Bags",
  "Dresses",
  "Jackets",
  "Gloves",
];

const TypeBar = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  return (
    <div>
      {/* Category bar */}
      <div className="p-10 md:px-40 md:py-20 flex flex-col  justify-between items-center ">
        <ul className="text-xs md:text-xl justify-between text-gray-600 w-120 md:w-180 lg:w-220 xl:w-280 h-10 md:h-12 bg-gray-300 flex gap-2 overflow-x-auto scrollbar-hide items-center text-center px-4 rounded-md">
          {categories.map((cat) => (
            <li
              key={cat}
              className={`px-2 py-1 rounded cursor-pointer whitespace-nowrap
                ${
                  selectedCategory === cat
                    ? "bg-gray-600 text-white"
                    : "hover:bg-gray-400 hover:text-white text-gray-700"
                } transition-colors`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </li>
          ))}
        </ul>
      </div>

      {/* Products */}
      <TypesItems selectedCategory={selectedCategory} />
    </div>
  );
};

export default TypeBar;
