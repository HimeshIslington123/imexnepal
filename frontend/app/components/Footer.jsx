import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaEnvelope,
} from "react-icons/fa";

const Footer = () => {
  return (
    <div className="w-full h-auto bg-[#1f2937] p-[10px] md:p-[30px] ">
      <div className="flex flex-col gap-7 md:flex-row md:gap-7">
        <div className="flex-1  p-4">
          <p className="text-xl font-semibold text-white">IMEX Cargo & Courier</p>

          <p className="max-w-[500px] text-gray-300 mt-2">
            Your trusted partner in global logistics, bridging Nepal to the rest
            of the world with precision and speed.
          </p>

          <div className="flex gap-4 mt-4 text-2xl">
            <FaFacebookF className="cursor-pointer text-white hover:text-blue-600" />
            <FaInstagram className="cursor-pointer text-white hover:text-pink-500" />
            <FaWhatsapp className="cursor-pointer text-white hover:text-green-500" />
            <FaEnvelope className="cursor-pointer text-white hover:text-red-500" />
          </div>
        </div>

        <div className="flex-1  hidden md:flex  p-4 justify-between text-gray-300 ">
          <div className="flex flex-col">
            <span className="font-semibold text-white">SOLUTIONS</span>
            <span>Air Freight</span>
            <span>Sea Freight</span>
            <span>Road Transport</span>
          </div>
          <div className="flex flex-col">
            <span className="font-semibold  text-white">COMPANY</span>
            <span>About us </span>
            <span>Global Locations</span>
            <span>Certifications</span>
          </div>
          <div className="flex flex-col">
            <span className="font-semibold  text-white">SUPPORT</span>
            <span>Track Shipments</span>
            <span>Contact Support</span>
            <span>FAQS</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
