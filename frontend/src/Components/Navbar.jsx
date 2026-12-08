
import React from "react";
import { Search, User, Heart, ShoppingBag } from "lucide-react";

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-1500px mx-auto px-6 h-20 flex items-center justify-between gap-8">

        <a href="/" className="text-4xl font-black text-pink-600">
          M
        </a>

        <div className="hidden lg:flex items-center gap-7 font-bold text-sm text-gray-800">
          <a href="#" className="hover:text-pink-600">MEN</a>
          <a href="#" className="hover:text-pink-600">WOMEN</a>
          <a href="#" className="hover:text-pink-600">KIDS</a>
          <a href="#" className="hover:text-pink-600">HOME & LIVING</a>
          <a href="#" className="hover:text-pink-600">BEAUTY</a>
          <a href="#" className="hover:text-pink-600">STUDIO</a>
        </div>

        <div className="hidden md:flex flex-1 max-w-md bg-gray-100 rounded-md items-center px-4 py-3">
          <Search size={19} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search for products, brands and more"
            className="bg-transparent outline-none px-3 w-full text-sm"
          />
        </div>

        <div className="flex items-center gap-6 text-gray-800">
          <div className="flex flex-col items-center cursor-pointer">
            <User size={21} />
            <span className="text-xs font-semibold">Profile</span>
          </div>

          <div className="flex flex-col items-center cursor-pointer">
            <Heart size={21} />
            <span className="text-xs font-semibold">Wishlist</span>
          </div>

          <div className="flex flex-col items-center cursor-pointer">
            <ShoppingBag size={21} />
            <span className="text-xs font-semibold">Bag</span>
          </div>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
