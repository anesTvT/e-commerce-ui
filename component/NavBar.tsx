"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Toogle } from "./DarkMode/Toogle";
import { useCart } from "@/app/Cart/CartContext/CartCont"; // ⬅️ Check this path matches your project
import { Bell, Home, Layout, Search, ShoppingBag } from "lucide-react";

function NavBar() {
  const [showSearch, setShowSearch] = useState(false);

  // 🛒 Get cart state from CartContext
  const { items } = useCart();

  // Total item count: sum of quantities
  const cartCount = items.reduce((total, item) => total + (item.quantity ?? 1), 0);

  const hasItems = cartCount > 0;

  function handleSearch() {
    setShowSearch(!showSearch);
  }

  return (
    <nav className="w-full h-20 bg-background shadow-md flex flex-row justify-between items-center px-4 md:px-8 lg:px-16">
      
      {/* Logo + Brand */}
      <div className="flex flex-row gap-2 md:gap-4 justify-center items-center p-4">
        <Link href="/">
          <Image src="/logo.png" alt="Logo" width={45} height={45} />
        </Link>
        <Link href="/">
        <h1 className="text-xl md:text-3xl lg:text-4xl font-bold">ACHRI</h1>
        </Link>
      </div>

      {/* Actions */}
      <div className="flex flex-row justify-center items-center gap-2 md:gap-4">

        <Toogle />

        {/* Search Input */}
<div className="flex items-center gap-2">
      {/* Search Input */}
      <input
        placeholder="Search"
        type="text"
        className={`rounded-md border border-gray-600 px-2 py-1 transition-all duration-200 
        ${showSearch ? "w-40 opacity-100" : "w-0 opacity-0"} 
        md:w-40 md:opacity-100`}
      />

      {/* Search Icon */}
      <Search
        className="cursor-pointer"
        onClick={() => setShowSearch(!showSearch)}
      />
    </div>

        {/* Search icon for small screens */}



        {/* Home */}
        <Link href="/">
          <Home />
        </Link>

        {/* Notifications */}
        <Link href="/">
          <Bell />
        </Link>

        {/* 🛒 Cart */}
        <Link href="/Cart" className="relative inline-block ml-2">
          <ShoppingBag />

          {/* Red dot if not empty */}
          {hasItems && (
            <span
              className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-red-500 border border-white"
            />
          )}

          {/* Number badge */}
          {cartCount > 0 && (
            <span
              className="absolute -top-2 -right-2 min-w-[18px] h-[18px] rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center"
            >
              {cartCount}
            </span>
          )}
        </Link>
        <Link href={"/Sign"}>
        <p className="text-l">Sign in</p>
        </Link>
      </div>
    </nav>
  );
}

export default NavBar;
