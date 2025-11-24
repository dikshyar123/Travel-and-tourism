import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  const linkStyle = ({ isActive }) =>
    isActive ? "text-black font-semibold" : "text-gray-700 hover:text-black";

  return (
    <nav className="absolute top-4 left-0 w-full z-50 px-6 py-4 bg-transparent">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <NavLink to="/" className="flex items-center">
          <span className="text-2xl md:text-2xl font-bold text-black">TRAVEL AGENCY</span>
        </NavLink>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-black"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Navigation Links */}
        <ul
          className={`${
            isOpen ? 'flex' : 'hidden'
          } flex-col md:flex-row md:flex items-center 
              absolute md:static top-20 left-0 w-full md:w-auto bg-white md:bg-transparent 
              shadow md:shadow-none px-6 py-4 md:p-0 space-y-4 md:space-y-0 md:space-x-6 transition-all duration-300`}
        >
          <li>
            <NavLink to="/" className={linkStyle}>
              <span className="text-sm md:text-lg">Home</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={linkStyle}>
              <span className="text-sm md:text-lg">About Us</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/destination" className={linkStyle}>
              <span className="text-sm md:text-lg">Destination</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/tour" className={linkStyle}>
              <span className="text-sm md:text-lg">Tour</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact-us" className={linkStyle}>
              <span className="text-sm md:text-lg">Contact Us</span>
            </NavLink>
          </li>

          {/* Login / Sign Up for Mobile */}
          <li className="md:hidden flex flex-col space-y-2 w-full">
            <NavLink to="/login" className="w-full">
              <button className="w-full text-black border border-black px-4 py-2 rounded hover:bg-black hover:text-white transition duration-200 text-sm">
                Login
              </button>
            </NavLink>
            <NavLink to="/signup" className="w-full">
              <button className="w-full bg-orange-500 text-white px-2 py-2 rounded hover:bg-orange-600 transition duration-200 text-sm">
                Sign Up
              </button>
            </NavLink>
          </li>
        </ul>

        {/* Login / Sign Up for Desktop */}
        <div className="hidden md:flex space-x-4">
          <NavLink to="/login">
            <button className="text-black border border-black px-4 py-2 rounded hover:bg-black hover:text-white transition duration-200 text-lg">
              Login
            </button>
          </NavLink>
          <NavLink to="/signup">
            <button className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition duration-200 text-lg">
              Sign Up
            </button>
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
