import React from "react";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-8 py-6 w-full">
      {/* Left Section: Logo */}
      <div className="flex items-center text-2xl font-bold">
        <span className="text-orange-500">inteli</span>
        <span className="text-black ml-1">COURSE</span>
      </div>
      {/* Right Section: Buttons */}
      <div className="flex gap-4">
        <button className="px-6 py-2 border-2 border-orange-500 text-orange-500 rounded-full font-medium transition hover:bg-orange-50 focus:outline-none">Login</button>
        <button className="px-6 py-2 bg-orange-500 text-white rounded-full font-medium shadow transition hover:bg-orange-600 focus:outline-none">Get In Touch</button>
      </div>
    </nav>
  );
};

export default Navbar;