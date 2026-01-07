import React from "react";

const StatsCard = ({ label, value, icon }) => {
  const isLucideIcon = typeof icon === "function";

  return (
    <div className="bg-white rounded-xl px-5 py-6 shadow-sm border flex items-center gap-4">
      {/* 👆 py-6 instead of py-4 → more height */}

      {/* Icon Box */}
      <div className="p-4 rounded-lg bg-indigo-50 flex items-center justify-center">
        {/* 👆 p-4 instead of p-3 → icon area taller */}
        {isLucideIcon ? (
          React.createElement(icon, {
            className: "w-6 h-6 text-indigo-500",
          })
        ) : (
          <img
            src={icon}
            alt={label}
            className="w-6 h-6 object-contain opacity-80"
          />
        )}
      </div>

      {/* Text */}
      <div>
        {/* Label */}
        <p className="text-base font-medium text-gray-600">
          {label}
        </p>

        {/* Value */}
        <p className="text-2xl font-semibold text-gray-800">
          ₹{value}
        </p>
      </div>
    </div>
  );
};

export default StatsCard;
