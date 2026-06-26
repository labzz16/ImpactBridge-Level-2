import React from 'react';

function Footer() {
  return (
    <footer className="bg-brand-black text-white text-center py-[60px]" id="contact">
      <div className="w-[90%] max-w-[1200px] mx-auto">
        <h2 className="text-2xl font-bold mb-[10px]">ImpactBridge</h2>
        <p className="text-base opacity-80 max-w-[500px] mx-auto mb-6">
          Connecting Skills, Time & Passion with Causes That Matter.
        </p>
        
        {/* Footer Navigation Links */}
        <div className="my-[25px] flex justify-center gap-[24px] flex-wrap">
          <a href="#" className="text-white hover:text-brand-accent transition-colors duration-300 text-sm font-medium">About</a>
          <a href="#" className="text-white hover:text-brand-accent transition-colors duration-300 text-sm font-medium">Contact</a>
          <a href="#" className="text-white hover:text-brand-accent transition-colors duration-300 text-sm font-medium">Privacy Policy</a>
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
