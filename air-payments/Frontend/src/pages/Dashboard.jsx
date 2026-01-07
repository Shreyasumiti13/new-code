import React from "react";
import StatsCard from "../components/dashboard/StatsCard";
import ActivityHeatmap from "../components/dashboard/ActivityHeatmap";
import QueriesDonut from "../components/dashboard/QueriesDonut";
import ActiveService from "../components/dashboard/ActiveService";
import { QUERY_STATS } from "../data/mockData";

const Dashboard = () => {
  return (
    <div className="flex-1 bg-gray-50 p-4 w-full">

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {QUERY_STATS.map((item) => (
          <StatsCard
            key={item.label}
            label={item.label}
            value={item.value}
            icon={item.icon}
          />
        ))}
      </div>

      {/* Heatmap */}
      <div className="flex gap-4 mb-6 h-[380px] w-full">
        <div className="flex-1">
          <ActivityHeatmap />
        </div>
      </div>

      {/* Pie + Active Service */}
      <div className="grid grid-cols-2 gap-4 h-[380px] w-full">
        <QueriesDonut />
        <ActiveService />
      </div>

    </div>
  );
};

export default Dashboard;
