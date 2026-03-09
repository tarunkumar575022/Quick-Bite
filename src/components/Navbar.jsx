import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  // 🔥 Active = Orange
  const navClass = ({ isActive }) =>
    `px-4 py-2 rounded-xl font-semibold transition ${
      isActive
        ? "bg-orange-500 text-white shadow-md"
        : "text-white hover:bg-white/10"
    }`;

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black border-b border-white/10 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        
        {/* LOGO */}
        <NavLink
          to="/"
          className="text-xl font-extrabold text-orange-500"
        >
          QuickBite
        </NavLink>

        {/* LINKS */}
        <div className="flex items-center gap-4">

          <NavLink to="/" className={navClass}>
            Home
          </NavLink>

          <NavLink to="/cart" className={navClass}>
            Cart
          </NavLink>

          <NavLink to="/orders" className={navClass}>
            Orders
          </NavLink>

          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-xl font-semibold bg-orange-500 text-white hover:bg-orange-600 transition"
            >
              Logout
            </button>
          ) : (
            <NavLink
              to="/login"
              className="px-4 py-2 rounded-xl font-semibold bg-orange-500 text-white hover:bg-orange-600 transition"
            >
              Login
            </NavLink>
          )}
        </div>
      </div>
    </nav>
  );
}
