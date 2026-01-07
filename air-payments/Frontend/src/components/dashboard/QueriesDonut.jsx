import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const DATA = [
  { name: "Successful", value: 650 },
  { name: "Failed", value: 220 },
  { name: "Pending", value: 130 },
];

const COLORS = ["#22C55E", "#EF4444", "#F59E0B"];

const QueriesDonut = () => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 h-full">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">
        Transaction Status
      </h3>

      <div className="flex items-center h-[260px]">

        {/* PIE — EXACT SAME */}
        <div className="h-full w-[260px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={DATA}
                dataKey="value"
                nameKey="name"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={4}
              >
                {DATA.map((_, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* RIGHT SIDE — SIMPLE LIST LIKE YOUR SS */}
        <div className="ml-8 space-y-4">
          {DATA.map((item, index) => (
            <div key={item.name} className="flex items-center gap-4">
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: COLORS[index] }}
              />
              <span className="text-gray-700 text-sm w-24">
                {item.name}
              </span>
              <span className="font-semibold text-gray-900">
                {item.value}
              </span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default QueriesDonut;
