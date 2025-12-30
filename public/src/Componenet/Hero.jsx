import React from "react";

const Hero = () => {
    return (
        <section className="w-full min-h-screen bg-[#FFFBEA] flex items-center justify-center px-4">
            <div className="max-w-5xl text-center">

                {/* Trusted Badge */}
                <div className="flex items-center justify-center mb-6">
                    <div className="flex items-center gap-2 bg-yellow-100 px-4 py-2 rounded-full border border-yellow-400">
                        <div className="flex -space-x-2">
                            <img src="https://randomuser.me/api/portraits/women/44.jpg" className="w-7 h-7 rounded-full border-2 border-white" />
                            <img src="https://randomuser.me/api/portraits/men/32.jpg" className="w-7 h-7 rounded-full border-2 border-white" />
                            <img src="https://randomuser.me/api/portraits/women/68.jpg" className="w-7 h-7 rounded-full border-2 border-white" />
                        </div>
                        <span className="text-sm font-medium text-gray-800">
                            Trusted by 20k+ people
                        </span>
                    </div>
                </div>

                {/* Heading */}
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-gray-800 leading-tight">
                    We Help Brands Grow With{" "}
                    <span className="text-yellow-500">Performance</span> Marketing
                </h1>

                {/* Description */}
                <p className="mt-6 text-gray-500 max-w-2xl mx-auto">
                    At our agency, we take pride in delivering impactful solutions that
                    combine creativity, strategy, and technology.
                </p>

                {/* Buttons */}
                <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                    <button className="bg-yellow-400 px-6 py-3 rounded-full font-medium">
                        Contact Me
                    </button>
                    <button className="bg-gray-800 text-white px-6 py-3 rounded-full">
                        Digital Marketer
                    </button>
                </div>

                {/* Image */}
                <div className="mt-12 w-full h-[300px] sm:h-[400px] md:h-[450px] lg:h-[500px] overflow-hidden rounded-xl shadow-lg">
                    <img
                        src="https://brightmatter.vercel.app/assets/hero-Jz0ycX1P.jpg"
                        alt="Hero"
                        className="w-full h-full object-cover"
                    />
                </div>

            </div>
        </section>
    );
};

export default Hero;
