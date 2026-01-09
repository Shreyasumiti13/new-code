import React, { useState, useEffect } from "react";
import { ChevronDown, Clock, Bell, Sun, Moon } from "lucide-react";

const Navbar = () => {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showCountryMenu, setShowCountryMenu] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const iconBtnClass =
    "relative w-11 h-11 flex items-center justify-center rounded-full bg-white shadow-md hover:bg-gray-100 transition";

  // Toggle global dark mode (NOT navbar styling)
  useEffect(() => {
    const root = document.documentElement;
    darkMode ? root.classList.add("dark") : root.classList.remove("dark");
  }, [darkMode]);

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 px-6 py-4">
      <div className="flex items-center justify-between">

        {/* Left */}
        <h1 className="text-xl font-bold text-gray-900">Dashboard</h1>

        {/* Right */}
        <div className="flex items-center gap-4">

          {/* 🌙 Light / Dark Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={iconBtnClass}
          >
            {darkMode ? (
              <Sun size={18} className="text-gray-700" />
            ) : (
              <Moon size={18} className="text-gray-700" />
            )}
          </button>

          {/* ⏰ Timer */}
          <div className="relative">
            <button
              onClick={() => setShowCountryMenu(!showCountryMenu)}
              className={iconBtnClass}
            >
              <Clock size={18} className="text-gray-700" />
            </button>

            {showCountryMenu && (
              <div className="absolute right-0 mt-2 w-36 bg-white border border-gray-200 rounded-lg shadow-md overflow-hidden">
                <button className="w-full px-4 py-2 text-sm hover:bg-gray-100 text-left">
                  India
                </button>
                <button className="w-full px-4 py-2 text-sm hover:bg-gray-100 text-left">
                  USA
                </button>
                <button className="w-full px-4 py-2 text-sm hover:bg-gray-100 text-left">
                  UK
                </button>
              </div>
            )}
          </div>

          {/* 🔔 Bell */}
          <button className={iconBtnClass}>
            <Bell size={18} className="text-gray-700" />
          </button>

          {/* 👤 User */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded-lg transition"
            >
              <img
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin"
                className="w-10 h-10 rounded-full border-2 border-gray-300"
              />
              <div className="text-left">
                <p className="text-xs text-gray-500">@pawan24</p>
                <p className="text-sm font-medium text-gray-700">
                  Pawan Kumar
                </p>
              </div>
              <ChevronDown size={16} className="text-gray-400" />
            </button>

            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2">
                <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100">
                  Settings
                </button>
                <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 text-red-600">
                  Logout
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
