import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavClick = (sectionId) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsOpen(false);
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
          <li>
            <button
              onClick={() => handleNavClick('home')}
              className="text-white hover:text-brand-accent transition-colors duration-300 bg-transparent border-none cursor-pointer text-base font-medium"
            >
              Home
            </button>
          </li>
          <li>
            <button
              onClick={() => handleNavClick('opportunities')}
              className="text-white hover:text-brand-accent transition-colors duration-300 bg-transparent border-none cursor-pointer text-base font-medium"
            >
              Opportunities
            </button>
          </li>
          <li>
            <button
              onClick={() => handleNavClick('organizations')}
              className="text-white hover:text-brand-accent transition-colors duration-300 bg-transparent border-none cursor-pointer text-base font-medium"
            >
              Organizations
            </button>
          </li>
          <li>
            <button
              onClick={() => handleNavClick('about')}
              className="text-white hover:text-brand-accent transition-colors duration-300 bg-transparent border-none cursor-pointer text-base font-medium"
            >
              About
            </button>
          </li>
          <li>
            <button
              onClick={() => handleNavClick('contact')}
              className="text-white hover:text-brand-accent transition-colors duration-300 bg-transparent border-none cursor-pointer text-base font-medium"
            >
              Contact
            </button>
          </li>
        </ul>

        {/* Desktop Action Buttons */}
        <div className="hidden md:flex gap-[12px]">
          <Link
            to="/login"
            className="px-[18px] py-[10px] rounded-[8px] text-[0.95rem] font-semibold border border-brand-accent text-brand-accent hover:bg-brand-accent hover:text-brand-black transition-all duration-300"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="px-[18px] py-[10px] rounded-[8px] text-[0.95rem] font-semibold bg-brand-accent text-brand-black hover:bg-brand-brown hover:text-white transition-all duration-300"
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile Hamburger Icon */}
        <div
          className="block md:hidden text-white text-2xl cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          <i className={isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars"}></i>
        </div>
      </div>

      {/* Mobile Links Menu */}
      {isOpen && (
        <div className="absolute top-[75px] left-0 w-full bg-brand-dark flex flex-col items-center py-5 gap-5 text-white border-t border-gray-800 md:hidden z-50">
          <button
            onClick={() => handleNavClick('home')}
            className="text-white hover:text-brand-accent transition-colors duration-300 bg-transparent border-none cursor-pointer text-base font-medium"
          >
            Home
          </button>
          <button
            onClick={() => handleNavClick('opportunities')}
            className="text-white hover:text-brand-accent transition-colors duration-300 bg-transparent border-none cursor-pointer text-base font-medium"
          >
            Opportunities
          </button>
          <button
            onClick={() => handleNavClick('organizations')}
            className="text-white hover:text-brand-accent transition-colors duration-300 bg-transparent border-none cursor-pointer text-base font-medium"
          >
            Organizations
          </button>
          <button
            onClick={() => handleNavClick('about')}
            className="text-white hover:text-brand-accent transition-colors duration-300 bg-transparent border-none cursor-pointer text-base font-medium"
          >
            About
          </button>
          <button
            onClick={() => handleNavClick('contact')}
            className="text-white hover:text-brand-accent transition-colors duration-300 bg-transparent border-none cursor-pointer text-base font-medium"
          >
            Contact
          </button>
          <div className="flex flex-col gap-3 w-[80%] items-center mt-2 pt-4 border-t border-gray-800">
            <Link
              to="/login"
              onClick={() => setIsOpen(false)}
              className="w-full text-center px-[18px] py-[10px] rounded-[8px] text-[0.95rem] font-semibold border border-brand-accent text-brand-accent hover:bg-brand-accent hover:text-brand-black transition-all duration-300"
            >
              Login
            </Link>
            <Link
              to="/register"
              onClick={() => setIsOpen(false)}
              className="w-full text-center px-[18px] py-[10px] rounded-[8px] text-[0.95rem] font-semibold bg-brand-accent text-brand-black hover:bg-brand-brown hover:text-white transition-all duration-300"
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
