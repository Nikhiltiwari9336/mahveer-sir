import React from "react";
import { FaCode, FaPaintBrush, FaBullhorn, FaMobileAlt } from "react-icons/fa";

const services = [
    {
        icon: <FaCode size={22} />,
        title: "Web Development",
        desc: "We create fast, responsive, and user-friendly websites tailored to your business needs.",
    },
    {
        icon: <FaPaintBrush size={22} />,
        title: "Graphic Design",
        desc: "Eye-catching visuals that speak your brand’s language. Our graphic design services",
    },
    {
        icon: <FaBullhorn size={22} />,
        title: "Digital Marketing",
        desc: "Grow your online presence with our strategic digital marketing services.",
    },
    {
        icon: <FaMobileAlt size={22} />,
        title: "Mobile App Development",
        desc: "Transform your ideas into functional, high-performance mobile apps.",
    },
];

const Service = () => {
    return (
        <section className="w-full bg-[#FFFBEA] py-20 px-4">
            <div className="max-w-6xl mx-auto">

                {/* Heading */}
                <div className="text-center mb-14">
                    <h2 className="text-3xl md:text-4xl font-semibold text-gray-800">
                        How we can Help you?
                    </h2>
                    <p className="mt-3 text-gray-500 max-w-xl mx-auto">
                        Whether you're launching a new business or looking to elevate your
                        existing brand.
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="flex gap-5 p-6 rounded-xl border border-yellow-400 bg-transparent hover:bg-yellow-50 transition"
                        >
                            {/* Icon */}
                            <div className="w-12 h-12 flex items-center justify-center rounded-full border border-yellow-400 text-yellow-500">
                                {service.icon}
                            </div>

                            {/* Content */}
                            <div>
                                <h3 className="text-lg font-semibold text-gray-800">
                                    {service.title}
                                </h3>
                                <p className="mt-1 text-sm text-gray-500 leading-relaxed">
                                    {service.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Service;
