import React from "react";
import { Landmark, Wallet } from "lucide-react";

const ActiveService = () => {
  return (
    <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200 h-full flex flex-col">
      <h3 className="text-xl font-semibold text-gray-800 mb-8">
        Active Service
      </h3>

      {/* Header */}
      <div className="flex justify-between text-sm text-gray-400 mb-8">
        <span>SERVICE</span>
        <span>CHARGES (%)</span>
      </div>

      {/* Content fills remaining space */}
      <div className="flex-1 flex flex-col justify-evenly">
        {/* Online Banking */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-teal-50 flex items-center justify-center">
              <Landmark className="w-6 h-6 text-teal-600" />
            </div>
            <span className="text-gray-700 text-base font-medium">
              Online Banking
            </span>
          </div>
          <span className="text-gray-900 text-base font-semibold">
            6.00 %
          </span>
        </div>

        <div className="border-t" />

        {/* Payout */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center">
              <Wallet className="w-6 h-6 text-orange-500" />
            </div>
            <span className="text-gray-700 text-base font-medium">
              Payout
            </span>
          </div>
          <span className="text-gray-900 text-base font-semibold">
            3.00 %
          </span>
        </div>
      </div>
    </div>
  );
};

export default ActiveService;
