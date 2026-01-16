import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // --- NEW: SMOOTH SCROLL HELPER ---
  const scrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.querySelector(id);
    if (element) {
      const offset = 80; // This accounts for the sticky navbar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 px-8 py-6 ${
      isScrolled ? 'bg-black/90 py-4 shadow-xl' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <a href="/">
          <h1 className="text-2xl font-serif tracking-widest text-white uppercase">
            <div className="flex-shrink-0 p-1">
              <img 
                src="/logo.png" 
                alt="Your Story Logo"
                className={`transition-all duration-500 object-contain ${
                  isScrolled 
                    ? 'h-20 md:h-14 scale-95' 
                    : 'h-20 md:h-24 scale-100'
                }`} 
                style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }}
              />
            </div>
          </h1>
        </a>
        
        <div className="hidden md:flex space-x-8 text-sm uppercase tracking-[0.2em] text-white/80">
          <a href="#portfolio" onClick={(e) => scrollToSection(e, '#portfolio')} className="hover:text-[#D4AF37] transition-colors">Portfolio</a>
          <a href="#experience" onClick={(e) => scrollToSection(e, '#experience')} className="hover:text-[#D4AF37] transition-colors">The Experience</a>
          <a href="#investment" onClick={(e) => scrollToSection(e, '#investment')} className="hover:text-[#D4AF37] transition-colors">Investment</a>
          <a href="#contact" onClick={(e) => scrollToSection(e, '#contact')} className="hover:text-[#D4AF37] transition-colors underline underline-offset-8 decoration-[#D4AF37]">Contact</a>
        </div>
        
        <Menu className="md:hidden text-white cursor-pointer" />
      </div>
    </nav>
  );
};

export default Navbar;