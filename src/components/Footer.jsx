import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="bg-brand-black text-white text-center py-[60px]" id="contact">
      <div className="w-[90%] max-w-[1200px] mx-auto">
        <Link to="/" className="text-2xl font-bold mb-[10px] inline-block text-white hover:text-brand-accent transition-colors duration-200">
          ImpactBridge
        </Link>
        <p className="text-base opacity-80 max-w-[500px] mx-auto mb-6">
          Connecting Skills, Time &amp; Passion with Causes That Matter.
        </p>

        {/* Footer Navigation Links */}
        <div className="my-[25px] flex justify-center gap-[24px] flex-wrap">
          <Link to="/about" className="text-white hover:text-brand-accent transition-colors duration-300 text-sm font-medium">About</Link>
          <Link to="/opportunities" className="text-white hover:text-brand-accent transition-colors duration-300 text-sm font-medium">Opportunities</Link>
          <Link to="/organizations" className="text-white hover:text-brand-accent transition-colors duration-300 text-sm font-medium">Organizations</Link>
          <Link to="/contact" className="text-white hover:text-brand-accent transition-colors duration-300 text-sm font-medium">Contact</Link>
        </div>

        {/* Social Icons */}
        <div className="mb-[20px] flex justify-center gap-[20px]">
          <a href="#" className="text-brand-accent text-[1.4rem] hover:text-white transition-colors duration-300">
            <i className="fab fa-linkedin"></i>
          </a>
          <a href="#" className="text-brand-accent text-[1.4rem] hover:text-white transition-colors duration-300">
            <i className="fab fa-instagram"></i>
          </a>
          <a href="#" className="text-brand-accent text-[1.4rem] hover:text-white transition-colors duration-300">
            <i className="fab fa-github"></i>
          </a>
        </div>

        <p className="text-[0.9rem] opacity-70">
          © 2026 ImpactBridge. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
