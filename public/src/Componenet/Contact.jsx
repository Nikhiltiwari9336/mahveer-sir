import React from "react";
import { FaUser, FaEnvelope } from "react-icons/fa";

const Contact = () => {
  return (
    <section className="w-full bg-white py-20 px-4">
      <div className="max-w-3xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-800">
            Reach out to us
          </h2>
          <p className="mt-3 text-gray-500">
            Let's talk! Whether it's a quick question or a big project, we're
            just a message away.
          </p>
        </div>

        {/* Form */}
        <form className="space-y-6">

          {/* Name & Email */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your name
              </label>
              <div className="relative">
                <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full border border-gray-300 rounded-md py-2 pl-10 pr-3 focus:outline-none focus:border-yellow-400"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Email
              </label>
              <div className="relative">
                <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border border-gray-300 rounded-md py-2 pl-10 pr-3 focus:outline-none focus:border-yellow-400"
                />
              </div>
            </div>

          </div>

          {/* Message */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Your message
            </label>
            <textarea
              rows="6"
              placeholder="Enter your message"
              className="w-full border border-gray-300 rounded-md p-3 resize-none focus:outline-none focus:border-yellow-400"
            ></textarea>
          </div>

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-black font-medium px-6 py-2 rounded-full transition"
            >
              submit →
            </button>
          </div>

        </form>
      </div>
    </section>
  );
};

export default Contact;
