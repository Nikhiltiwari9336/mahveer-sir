import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaGoogle,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="w-full bg-[#FFFBEA] pt-16 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pb-10 border-b border-gray-300">

          {/* Left */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
              Brightmatter.ai
              <span className="w-2 h-2 bg-yellow-400 rounded-full inline-block"></span>
            </h2>

            <p className="mt-4 text-gray-500 max-w-sm">
              Whether you're launching a new business or looking to elevate your
              existing brand.
            </p>

            <ul className="flex gap-6 mt-6 text-gray-600 text-sm">
              <li className="hover:text-yellow-500 cursor-pointer">Home</li>
              <li className="hover:text-yellow-500 cursor-pointer">Services</li>
              <li className="hover:text-yellow-500 cursor-pointer">Our Works</li>
              <li className="hover:text-yellow-500 cursor-pointer">Contact us</li>
            </ul>
          </div>

          {/* Right */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800">
              Subscribe to our newsletter
            </h3>
            <p className="mt-2 text-gray-500 text-sm">
              The latest news, articles, and resources, sent to your inbox
              weekly.
            </p>

            <div className="mt-4 flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:border-yellow-400"
              />
              <button className="bg-yellow-400 hover:bg-yellow-500 text-black px-6 py-2 rounded-md font-medium transition">
                Subscribe
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center py-6 text-sm text-gray-500">

          <p>
            Copyright 2025 © TheAbhishekCodes · All Right Reserved.
          </p>

          <div className="flex gap-4 mt-4 sm:mt-0 text-yellow-500">
            <FaFacebookF className="cursor-pointer hover:text-yellow-600" />
            <FaTwitter className="cursor-pointer hover:text-yellow-600" />
            <FaInstagram className="cursor-pointer hover:text-yellow-600" />
            <FaLinkedinIn className="cursor-pointer hover:text-yellow-600" />
            <FaGoogle className="cursor-pointer hover:text-yellow-600" />
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
