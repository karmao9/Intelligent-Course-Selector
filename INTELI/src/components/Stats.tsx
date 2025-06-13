import React from "react";

const stats = [
  { value: "10+", label: "years of experience" },
  { value: "600+", label: "Recommendation" },
  { value: "800+", label: "Happy Clients" },
];

const Stats = () => {
  return (
    <div className="flex flex-col sm:flex-row gap-4 mt-8">
      {stats.map((stat, idx) => (
        <div
          key={idx}
          className="flex flex-col items-center bg-white rounded-2xl shadow-md px-8 py-6 min-w-[160px]"
        >
          <span className="text-2xl font-bold text-black mb-1">{stat.value}</span>
          <span className="text-gray-600 text-sm text-center">{stat.label}</span>
        </div>
      ))}
    </div>
  );
};

export default Stats;