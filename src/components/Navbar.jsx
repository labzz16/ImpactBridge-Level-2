import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Opportunities', to: '/opportunities' },
  { label: 'Organizations', to: '/organizations' },
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-[1000] bg-brand-dark shadow-brand">
      <div className="w-[90%] max-w-[1200px] mx-auto flex justify-between items-center h-[75px]">
        {/* Logo */}
        <Link to="/" className="text-white text-2xl font-bold flex items-center gap-[10px] select-none">
          <i className="fa-solid fa-hand-holding-heart text-brand-accent"></i>
          <span>ImpactBridge</span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex list-none gap-[25px]">
          {navLinks.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className={`transition-colors duration-200 text-base font-medium ${
                  isActive(link.to)
                    ? 'text-brand-accent'
                    : 'text-white hover:text-brand-accent'
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop Action Buttons */}
        <div className="hidden md:flex gap-[12px]">
          <Link
            to="/login"
            className="px-[18px] py-[10px] rounded-[8px] text-[0.95rem] font-semibold border border-brand-accent text-brand-accent hover:bg-brand-accent hover:text-brand-black transition-all duration-200"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="px-[18px] py-[10px] rounded-[8px] text-[0.95rem] font-semibold bg-brand-accent text-brand-black hover:bg-brand-brown hover:text-white transition-all duration-200"
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile Hamburger Icon */}
        <div
          className="block md:hidden text-white text-2xl cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          <i className={isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'}></i>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-[75px] left-0 w-full bg-brand-dark flex flex-col items-center py-5 gap-4 text-white border-t border-gray-800 md:hidden z-50">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setIsOpen(false)}
              className={`text-base font-medium transition-colors duration-200 ${
                isActive(link.to) ? 'text-brand-accent' : 'text-white hover:text-brand-accent'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="flex flex-col gap-3 w-[80%] items-center mt-2 pt-4 border-t border-gray-800">
            <Link
              to="/login"
              onClick={() => setIsOpen(false)}
              className="w-full text-center px-[18px] py-[10px] rounded-[8px] text-[0.95rem] font-semibold border border-brand-accent text-brand-accent hover:bg-brand-accent hover:text-brand-black transition-all duration-200"
            >
              Login
            </Link>
            <Link
              to="/register"
              onClick={() => setIsOpen(false)}
              className="w-full text-center px-[18px] py-[10px] rounded-[8px] text-[0.95rem] font-semibold bg-brand-accent text-brand-black hover:bg-brand-brown hover:text-white transition-all duration-200"
            >
              Sign Up
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
