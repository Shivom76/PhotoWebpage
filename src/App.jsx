import React from 'react';
import Navbar from './components/sections/Navbar';
import Hero from './components/sections/Hero';
import ValueSection from './components/sections/ValueSection';
import Portfolio from './components/sections/Portfolio';
import Investment from './components/sections/Investment';
import Contact from './components/sections/Contact';

function App() {

  return (
    <div className="bg-white selection:bg-champagne selection:text-white">
      {/* The sticky navigation */}
      <Navbar />

      <main>
        {/* Full-screen entrance */}
        <Hero />

        {/* The "Three Pillars" value section */}
        <ValueSection />

        {/* The visual showcase */}
        <Portfolio />

        {/* Pricing/Collections */}
        <Investment />

        {/* Inquiry form */}
        <Contact />
      </main>

      {/* Simple Editorial Footer */}
      <footer className="bg-black text-white py-12 px-8 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="mb-8 md:mb-0">
            <h2 className="text-2xl font-serif tracking-widest uppercase">Your Story</h2>
            <p className="text-zinc-500 text-xs mt-2 uppercase tracking-widest">Est. 2018 — Wedding Photography</p>
          </div>
          <div className="flex space-x-6 text-xs uppercase tracking-widest text-zinc-400">
            <a href="#" className="hover:text-champagne transition-colors">Facebook</a>
            <a href="#" className="hover:text-champagne transition-colors">Instagram</a>
            {/* <a href="#" className="hover:text-champagne transition-colors">Pinterest</a> */}
          </div>
        </div>
        {/* <div className="text-center mt-12 pt-8 border-t border-zinc-900">
          <p className="text-[10px] text-zinc-400 uppercase tracking-widest">Capturing memories</p>
        </div> */}
      </footer>
    </div>
  );
}

export default App;