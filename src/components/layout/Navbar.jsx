import React, { useState } from 'react';

export default function Navbar({ setStep }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (step) => {
    // Mengubah step halaman
    setStep(step);
    
    // Menutup menu mobile
    setIsOpen(false); 

    // Menambahkan logika scroll ke paling atas (Top: 0)
    // 'smooth' memberikan efek transisi yang halus
    window.scrollTo({
      top: 0,
      behavior: 'smooth' 
    });
  };

  return (
    <nav className="bg-[#CCFBF1] sticky top-0 z-50 transition-all duration-300 border-b border-[#b2ebe7]/50">
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-3.5 flex justify-between items-center">
        
        {/* Logo */}
        <div 
          className="cursor-pointer group flex flex-col items-start shrink-0"
          onClick={() => handleNavClick('home')}
        >
          <span className="text-2xl font-serif font-black text-[#0F172A] leading-[0.8] tracking-tighter">
            Hair
          </span>
          <span className="text-2xl font-serif font-black text-[#0F172A] tracking-tighter">
            Chek
          </span>
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-16">
          <ul className="flex gap-12 font-bold text-[#4B5563] tracking-wide text-sm uppercase">
            <li 
              className="cursor-pointer hover:text-[#0F172A] transition-colors relative group" 
              onClick={() => handleNavClick('home')}
            >
              Home
              <span className="absolute bottom-[-4px] left-0 w-0 h-[2px] bg-[#52B759] group-hover:w-full transition-all duration-300"></span>
            </li>
            <li 
              className="cursor-pointer hover:text-[#0F172A] transition-colors relative group" 
              onClick={() => handleNavClick('about')}
            >
              About
              <span className="absolute bottom-[-4px] left-0 w-0 h-[2px] bg-[#52B759] group-hover:w-full transition-all duration-300"></span>
            </li>
            <li className="cursor-pointer hover:text-[#0F172A] transition-colors">
              Features
            </li>
          </ul>

          <button 
            onClick={() => handleNavClick('quiz')}
            className="bg-[#52B759] text-white px-6 py-2 rounded-lg font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:bg-[#45a34c] transition-all active:scale-95 shadow-md"
          >
            Register Now 
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="lg:hidden flex items-center">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="text-[#0F172A] focus:outline-none p-2"
          >
            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16m-7 6h7" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`lg:hidden transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-6 pt-2 pb-8 space-y-4 bg-[#CCFBF1] border-t border-[#b2ebe7]/30">
          <button onClick={() => handleNavClick('home')} className="block w-full text-left text-lg font-bold text-[#4B5563] hover:text-[#0F172A] py-2">Home</button>
          <button onClick={() => handleNavClick('about')} className="block w-full text-left text-lg font-bold text-[#4B5563] hover:text-[#0F172A] py-2">About</button>
          <button className="block w-full text-left text-lg font-bold text-[#4B5563] hover:text-[#0F172A] py-2">Features</button>
          <div className="pt-4">
            <button 
              onClick={() => handleNavClick('quiz')}
              className="w-full bg-[#52B759] text-white py-4 rounded-xl font-black text-sm uppercase tracking-widest shadow-lg flex justify-center items-center gap-2"
            >
              Register Now
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}