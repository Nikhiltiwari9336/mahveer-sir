import React from "react";
import {
  FaMicrosoft,
  FaFacebookF,
  FaLinkedinIn,
  FaApple,
  FaInstagram,
  FaGoogle,
  FaGoogleDrive,
} from "react-icons/fa";

const Company = () => {
  return (
    <section className="w-full py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 text-center">

        {/* Heading */}
        <p className="text-gray-700 font-medium mb-10">
          Trusted by leading companies
        </p>

        {/* Logos */}
        <div className="flex flex-wrap justify-center gap-6">
          {[
            FaMicrosoft,
            FaFacebookF,
            FaLinkedinIn,
            FaApple,
            FaInstagram,
            FaGoogle,
            FaGoogleDrive,
          ].map((Icon, index) => (
            <div
              key={index}
              className="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center rounded-full border border-yellow-400 text-yellow-500 hover:bg-yellow-400 hover:text-white transition"
            >
              <Icon size={22} />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Company;
