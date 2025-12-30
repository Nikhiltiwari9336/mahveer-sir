import React, { useState } from "react";
import { FaArrowRight, FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="w-full fixed top-0 left-0 z-50 bg-white shadow-md">
      <div className="flex justify-between items-center p-4 sm:px-12 md:px-20 lg:px-32">

        {/* Logo */}
        <div className="text-3xl font-bold text-gray-800">
          Britio.io
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6 text-gray-600 font-semibold">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <Link to="/about" className="hover:text-blue-600">About</Link>
          <Link to="/services" className="hover:text-blue-600">Services</Link>
          <Link to="/contact" className="hover:text-blue-600">Contact</Link>
        </div>

        {/* Desktop Button */}
        <div className="hidden md:block">
          <Link
            to="/contact"
            className="flex items-center gap-2 bg-amber-300 text-white px-4 py-2 rounded-full hover:bg-blue-700 transition"
          >
            Contact Me
            <FaArrowRight />
          </Link>
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden text-2xl cursor-pointer" onClick={() => setOpen(!open)}>
          {open ? <FaTimes /> : <FaBars />}
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white shadow-lg">
          <div className="flex flex-col items-center space-y-6 py-6 text-gray-600 font-semibold">
            <Link to="/" onClick={() => setOpen(false)}>Home</Link>
            <Link to="/about" onClick={() => setOpen(false)}>About</Link>
            <Link to="/services" onClick={() => setOpen(false)}>Services</Link>
            <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>

            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 bg-amber-300 text-white px-6 py-2 rounded-full"
            >
              Contact Me
              <FaArrowRight />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
