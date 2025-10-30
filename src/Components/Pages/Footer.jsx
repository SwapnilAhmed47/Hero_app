import React from "react";
import { FaFacebook } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";
import heroImg from "../../assets/logo.png"


const Footer = () => {
  return (
    <div className="bg-[#001931] p-10 mt-10">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img className="w-[40px]" src={heroImg} alt="" />
          <h1 className="text-white font-bold">HERO.IO</h1>
        </div>
        <div className="text-white">
          <h1 >Social Links</h1>
          <div className="flex gap-2">
            <p className=""><FaFacebook /></p>
            <p><FaLinkedin/></p>
            <p><FaTwitter/></p>
          </div>
        </div>
      </div>
      <p className="border-b-1 border-gray-500 py-3"></p>
      <p className="text-center text-gray-500 text-sm mt-10">
  Copyright © {new Date().getFullYear()} - All rights reserved
</p>

    </div>
  );
};

export default Footer;
