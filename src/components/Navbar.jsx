import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import '@fortawesome/fontawesome-free/css/all.min.css';
import logo from '../images/logo.png';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'B2B', path: '/b2b' },
    { name: 'Shop', path: '/shop' },
    { name: 'Collabs', path: '/collabs' },
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Blogs', path: '/blogs' },
  ];

  return (
    <nav className="bg-white ">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16 flex items-center justify-between h-20">
        {/* Left - Logo */}
        <div className="flex items-center w-1/3">
          <img src={logo} alt="Haati Logo" className="h-10 w-auto object-contain" />
        </div>

        {/* Center - Desktop Nav */}
        <ul className="hidden md:flex items-center justify-center w-1/3 space-x-10 text-lg">
          {navLinks.map((link) => (
            <li key={link.name}>
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  isActive
                    ? 'text-gray-600 border-b-2 border-red-700 pb-1'
                    : 'text-gray-400 hover:text-gray-600 transition'
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Right - Icons */}
        <div className="hidden md:flex items-center justify-end w-1/3 space-x-6 text-red-700 text-xl cursor-pointer">
          <i className="fas fa-search" />
          <i className="fas fa-user-circle" />
          <i className="far fa-heart" />
          <i className="fas fa-shopping-cart" />
        </div>

        {/* Mobile - Hamburger */}
        <div className="md:hidden flex items-center text-2xl text-red-700" onClick={() => setIsOpen(!isOpen)}>
          <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'}`} />
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden px-6 pb-4 bg-white shadow-md">
          <ul className="flex flex-col space-y-4 text-lg text-gray-600">
            {navLinks.map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.path}
                  onClick={() => setIsOpen(false)} // close on click
                  className={({ isActive }) =>
                    isActive
                      ? 'block font-medium text-red-700'
                      : 'block hover:text-red-700 transition'
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
            {/* Icons below links */}
            <div className="flex justify-start space-x-6 pt-4 text-red-700 text-xl">
              <i className="fas fa-search" />
              <i className="fas fa-user-circle" />
              <i className="far fa-heart" />
              <i className="fas fa-shopping-cart" />
            </div>
          </ul>
        </div>
      )}
    </nav>
  );
}
