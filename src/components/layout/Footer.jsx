import React from 'react';

export default function Footer({ setStep }) {
  
  // Fungsi internal untuk menangani navigasi dan scroll
  const handleNavClick = (targetStep) => {
    setStep(targetStep);
    // Memastikan setiap kali navigasi di klik, layar kembali ke posisi paling atas
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="w-full bg-[#ccfbf1] border-t border-[#b2ebe7] mt-auto relative overflow-hidden font-sans">
      {/* Ornamen Latar Belakang Halus */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#1e7355]/5 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-10 relative z-10">
        
        {/* Grid Utama */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20">
          
          {/* Kolom 1: Identitas Brand */}
          <div className="space-y-6">
            <div 
              className="cursor-pointer group flex flex-col items-start shrink-0"
              onClick={() => handleNavClick('home')}
            >
              <span className="text-2xl font-serif font-black text-[#0f172a] leading-[0.8] tracking-tighter">
                Hair
              </span>
              <span className="text-2xl font-serif font-black text-[#000000] tracking-tighter group-hover:text-[#0f172a] transition-colors">
                Chek
              </span>
            </div>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed max-w-xs font-medium opacity-80">
            Empower your hair care journey with recommendations using the SAW method. Intelligent analysis for your unique beauty.
            </p>
          </div>

          {/* Kolom 2: Navigasi */}
          <div className="flex flex-col space-y-6">
            <h4 className="text-[#0f172a] font-black uppercase tracking-[0.25em] text-[10px]">Navigation</h4>
            <nav className="flex flex-col space-y-3">
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About Us' },
                { id: 'quiz', label: 'Start Quiz' }
              ].map((item) => (
                <button 
                  key={item.id}
                  onClick={() => handleNavClick(item.id)} 
                  className="text-left text-slate-600 hover:text-[#1e7355] hover:translate-x-2 text-sm font-bold transition-all duration-300"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Kolom 3: Legal & Support */}
          <div className="flex flex-col space-y-6">
            <h4 className="text-[#0f172a] font-black uppercase tracking-[0.25em] text-[10px]">Resources</h4>
            <nav className="flex flex-col space-y-3">
              <button className="text-left text-slate-600 hover:text-[#1e7355] hover:translate-x-2 text-sm font-bold transition-all duration-300">User Guide</button>
              <button className="text-left text-slate-600 hover:text-[#1e7355] hover:translate-x-2 text-sm font-bold transition-all duration-300">Privacy Policy</button>
              <button className="text-left text-slate-600 hover:text-[#1e7355] hover:translate-x-2 text-sm font-bold transition-all duration-300">Terms of Service</button>
            </nav>
          </div>

          {/* Kolom 4: Newsletter Interaktif */}
          <div className="flex flex-col space-y-6">
            <h4 className="text-[#0f172a] font-black uppercase tracking-[0.25em] text-[10px]">Stay Updated</h4>
            <div className="relative group">
              <input 
                type="email" 
                placeholder="Email address" 
                className="w-full px-5 py-4 rounded-2xl border border-[#b2ebe7] focus:ring-4 focus:ring-[#1e7355]/10 focus:border-[#1e7355] focus:outline-none text-sm bg-white/60 backdrop-blur-sm transition-all shadow-sm" 
              />
              <button className="mt-3 w-full bg-[#1e7355] hover:bg-[#0f172a] text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl hover:shadow-[#1e7355]/20 active:scale-[0.97] transition-all duration-300 flex items-center justify-center gap-2">
                Join Now <span className="text-lg">→</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Section: Copyright */}
        <div className="pt-8 border-t border-[#1e7355]/10 flex flex-col items-center gap-4">
          <p className="text-[9px] md:text-[10px] text-slate-400 font-black uppercase tracking-[0.4em] text-center opacity-70">
            © 2025 HAIRCHEK SYSTEM • ALL RIGHTS RESERVED
          </p>
        </div>
      </div>
    </footer>
  );
}