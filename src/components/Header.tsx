import React from "react";
import { useNavigate } from "react-router-dom";
import { LocalService } from "../localService";
import {
  Home,
  BarChart2,
  PieChart,
  LogOut,
} from "lucide-react"; // icon thư viện lucide-react

const Header: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    LocalService.setCurrentUserEmail(null);
    navigate("/login");
  };

  return (
    <header className="bg-[#1f2328] text-gray-200 px-6 py-3 flex items-center justify-between shadow-md">
      {/* Logo / Tên ứng dụng */}
      <div
        className="flex items-center space-x-2 cursor-pointer"
        onClick={() => navigate("/dashboard")}
      >
        <div className="bg-indigo-600 text-white font-bold text-lg rounded-md px-2 py-1">
          EM
        </div>
        <h1 className="text-lg font-semibold tracking-wide">
          Expense Manager
        </h1>
      </div>

      {/* Menu */}
      <nav className="flex items-center space-x-6">
        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center space-x-1 hover:text-white transition"
        >
          <Home size={18} />
          <span>Dashboard</span>
        </button>

        <button
          onClick={() => navigate("/categories")}
          className="flex items-center space-x-1 hover:text-white transition"
        >
          <PieChart size={18} />
          <span>Categories</span>
        </button>

        <button
          onClick={() => navigate("/reports")}
          className="flex items-center space-x-1 hover:text-white transition"
        >
          <BarChart2 size={18} />
          <span>Reports</span>
        </button>

        <button
          onClick={handleLogout}
          className="flex items-center space-x-1 text-red-400 hover:text-red-500 transition"
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </nav>
    </header>
  );
};

export default Header;
