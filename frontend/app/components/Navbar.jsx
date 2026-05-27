"use client";

import React, { useState } from "react";

const Navbar = () => {
  const [isOpen, setOpen] = useState(false);

  return (
    <div className="w-full fixed top-0 left-0 z-[999]">
      {/* Desktop Navbar */}
      <div className="hidden md:flex items-center justify-between p-[20px] bg-white">
        <h1 className="text-red-800 font-semibold text-[25px]">
          IMEX cargos
        </h1>

        <div className="flex items-center gap-[20px]">
          <h1 className="cursor-pointer hover:text-red-800">Services</h1>
          <h1 className="cursor-pointer hover:text-red-800">About us</h1>
          <h1 className="cursor-pointer hover:text-red-800">Contact us</h1>
          <h1 className="cursor-pointer hover:text-red-800">Pricing</h1>
        </div>

        <button className="px-[15px] py-[8px] border border-red-800 font-semibold text-red-800 hover:bg-red-800 hover:text-white transition">
          Get a quote
        </button>
      </div>

      {/* Mobile Navbar */}
      <div className="md:hidden bg-white">
        <div className="flex items-center justify-between p-[20px]">
          <h1 className="text-red-800 font-semibold text-[25px]">
            IMEX cargo
          </h1>

          <button
            className="text-[30px]"
            onClick={() => setOpen(!isOpen)}
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="w-full bg-white shadow-lg p-[20px] flex flex-col gap-[20px]">
            <h1 className="cursor-pointer hover:text-red-800">
              Services
            </h1>

            <h1 className="cursor-pointer hover:text-red-800">
              About us
            </h1>

            <h1 className="cursor-pointer hover:text-red-800">
              Contact us
            </h1>

            <h1 className="cursor-pointer hover:text-red-800">
              Pricing
            </h1>

            <button className="w-full py-[10px] border border-red-800 font-semibold text-red-800 hover:bg-red-800 hover:text-white transition">
              Get a quote
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;