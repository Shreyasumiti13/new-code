import React, { useState } from "react";
import {
  Home,
  CheckCircle,
  Settings,
  User,
  QrCode,
} from "lucide-react";

import { NavLink } from "react-router-dom";
import logo from "../../assets/Logo.png";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <aside
      className={`bg-white border-r border-gray-200 min-h-screen p-4
      transition-all duration-300 ease-in-out
      ${isOpen ? "w-64" : "w-20"}`}
    >
      {/* LOGO */}
      <div
        className="flex justify-center mb-10 cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <img
          src={logo}
          alt="Paydev Logo"
          className={`transition-all duration-300 object-contain
            ${isOpen ? "w-40" : "w-12"}`}
        />
      </div>

      {/* Navigation */}
      <nav className="space-y-3">
        <NavItem icon={Home} label="Home" to="/" isOpen={isOpen} />
        <NavItem icon={CheckCircle} label="Payin" to="/solved-queries" isOpen={isOpen} />
        <NavItem icon={Settings} label="API Setting" to="/api-setting" isOpen={isOpen} />
        <NavItem icon={User} label="Profile" to="/profile" isOpen={isOpen} />
        <NavItem icon={User} label="Transaction" to="/transactions" isOpen={isOpen} />
        <NavItem icon={User} label="Settlement" to="/settlement-history" isOpen={isOpen} />

        {/* ✅ NEW 2FA OPTION */}
        <NavItem icon={QrCode} label="2FA" to="/2fa" isOpen={isOpen} />

      </nav>
    </aside>
  );
};

const NavItem = ({ icon: Icon, label, to, isOpen }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all
        ${isActive ? "bg-[#D9D9D9]" : "hover:bg-[#FFFDF7] hover:shadow-md"}
        text-gray-600`
      }
    >
      <Icon size={20} />
      {isOpen && <span className="whitespace-nowrap">{label}</span>}
    </NavLink>
  );
};

export default Sidebar;
