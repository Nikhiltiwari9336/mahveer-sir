import React from "react";

const teamMembers = [
  {
    name: "Healy Carter",
    role: "CEO, founder",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Anny gorgy",
    role: "CEO, founder",
    img: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    name: "alexy cooper",
    role: "Ads manager",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Sara walker",
    role: "Vice president",
    img: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    name: "Jammy cooper",
    role: "MD",
    img: "https://randomuser.me/api/portraits/men/45.jpg",
  },
  {
    name: "Emily Carter",
    role: "Graphics",
    img: "https://randomuser.me/api/portraits/women/12.jpg",
  },
  {
    name: "john mille",
    role: "Head manager",
    img: "https://randomuser.me/api/portraits/men/52.jpg",
  },
  {
    name: "Andorson",
    role: "Digital Ads",
    img: "https://randomuser.me/api/portraits/men/77.jpg",
  },
];

const Work = () => {
  return (
    <section className="w-full bg-white py-20 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-800">
            Meet the team
          </h2>
          <p className="mt-3 text-gray-500 max-w-xl mx-auto">
            Behind every successful project is a passionate and skilled team —
            and ours is no exception.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="flex items-center gap-4 p-4 rounded-xl border border-yellow-400 hover:bg-yellow-50 transition"
            >
              {/* Avatar */}
              <img
                src={member.img}
                alt={member.name}
                className="w-12 h-12 rounded-full object-cover"
              />

              {/* Info */}
              <div>
                <h4 className="text-sm font-semibold text-gray-800 capitalize">
                  {member.name}
                </h4>
                <p className="text-xs text-gray-500">{member.role}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Work;
