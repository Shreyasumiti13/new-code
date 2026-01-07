import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const HOUR_DATA = [
  { hour: "00", amount: 80 },
  { hour: "01", amount: 60 },
  { hour: "02", amount: 40 },
  { hour: "03", amount: 30 },
  { hour: "04", amount: 50 },
  { hour: "05", amount: 90 },

  { hour: "06", amount: 180 },
  { hour: "07", amount: 350 },
  { hour: "08", amount: 720 },
  { hour: "09", amount: 1200 },
  { hour: "10", amount: 1600 },
  { hour: "11", amount: 1900 },

  { hour: "12", amount: 2100 },
  { hour: "13", amount: 2300 },
  { hour: "14", amount: 2200 },
  { hour: "15", amount: 2000 },
  { hour: "16", amount: 1800 },
  { hour: "17", amount: 1500 },

  { hour: "18", amount: 1200 },
  { hour: "19", amount: 900 },
  { hour: "20", amount: 650 },
  { hour: "21", amount: 420 },
  { hour: "22", amount: 260 },
  { hour: "23", amount: 150 },
];

const ActivityHeatmap = () => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 h-full">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">
        Amount vs Hour 
      </h3>

      <div className="h-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={HOUR_DATA}
            margin={{ top: 10, right: 0, left: 0, bottom: 10 }}
          >
            <defs>
              <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                {/* Subtle gradient, more transparency */}
                <stop offset="0%" stopColor="#6366F1" stopOpacity={0.2} />
                <stop offset="60%" stopColor="#6366F1" stopOpacity={0.05} />
                <stop offset="100%" stopColor="#6366F1" stopOpacity={0} />
              </linearGradient>
            </defs>

            <XAxis dataKey="hour" tickLine={false} axisLine={{ stroke: "#e5e7eb" }} />
            <YAxis tickLine={false} axisLine={{ stroke: "#e5e7eb" }} />
            <Tooltip />

            <Area
              type="monotone"
              dataKey="amount"
              stroke="#4F46E5"   // darker, stronger line
              strokeWidth={2.5}
              fill="url(#colorAmount)"
              dot={{ r: 3, fill: "#4F46E5" }} // small dots to emphasize peaks
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ActivityHeatmap;
