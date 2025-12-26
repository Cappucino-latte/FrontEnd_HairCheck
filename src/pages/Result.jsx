import React, { useMemo } from 'react';
import { useQuiz } from '../context/QuizContext';
import { products, weights } from '../data/products';
import { calculateSAW } from '../utils/sawLogic';
import { motion } from 'framer-motion';

export default function Result({ onReset, setStep }) {
  const { answers } = useQuiz();

  // Memastikan halaman otomatis ke paling atas saat dimuat
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Hitung ranking produk menggunakan logika SAW
  const rankedResults = useMemo(() => {
    return calculateSAW(answers, products, weights);
  }, [answers]);

  const bestMatch = rankedResults[0];

  // Mapping data profil dari jawaban context untuk ditampilkan di header
  const hairType = answers.C1?.label || "Not specified";
  const primaryGoal = answers.C4?.label || "Not specified";
  const mainConcerns = Array.isArray(answers.C3?.label) 
    ? answers.C3.label.join(", ") 
    : (answers.C3?.label || "None");

  return (
    <div className="min-h-screen bg-white py-10 md:py-16 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        
        {/* --- HEADER SECTION (Sesuai Referensi Gambar) --- */}
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-[#e6fffb] text-[#2dd4bf] px-4 py-1.5 rounded-full mb-6 border border-[#ccfbf1]"
          >
            <span className="text-sm">✨</span>
            <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.15em]">
              Your Personalized Results
            </span>
          </motion.div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-slate-900 mb-8 leading-tight">
            Your Perfect <span className="text-[#2dd4bf]">Hair Care Routine</span>
          </h2>

          {/* Box Pesan Utama (Dashed Border) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="border-2 border-dashed border-[#57c9d6] rounded-[2.5rem] p-8 md:p-12 mb-14 bg-white shadow-sm"
          >
            <p className="text-xl md:text-3xl font-serif text-slate-800 leading-relaxed italic">
              "Heat protection is essential for your styling routine. Boost volume with lightweight, lifting formulas."
            </p>
          </motion.div>

          {/* Section Profil Pengguna (Tab Style) */}
          <div className="relative pt-4 max-w-4xl mx-auto">
            <div className="absolute -top-3 left-6 md:left-10 z-10">
              <div className="bg-[#ccfbf1] text-[#1e7355] px-4 py-1 rounded-t-xl text-[10px] font-black uppercase tracking-widest border-x border-t border-teal-100">
                Your Hair Profile
              </div>
            </div>

            <div className="bg-white border border-slate-100 rounded-[2rem] shadow-sm p-8 md:p-10 font-sans">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4">
                <div className="space-y-1 md:border-r border-slate-100 last:border-0">
                  <p className="text-xs md:text-sm font-bold text-slate-400 uppercase tracking-tighter">Hair Type</p>
                  <p className="text-sm md:text-base font-bold text-[#4d9261] lowercase leading-none">{hairType}</p>
                </div>
                <div className="space-y-1 md:border-r border-slate-100 last:border-0">
                  <p className="text-xs md:text-sm font-bold text-slate-400 uppercase tracking-tighter">Primary Goal</p>
                  <p className="text-sm md:text-base font-bold text-[#4d9261] lowercase leading-none">{primaryGoal}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs md:text-sm font-bold text-slate-400 uppercase tracking-tighter">Main Concerns</p>
                  <p className="text-sm md:text-base font-bold text-[#4d9261] lowercase leading-none">{mainConcerns}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* --- TOP PRODUCT RECOMMENDATION --- */}
        <div className="bg-[#ccfbf1]/30 rounded-[3rem] p-6 sm:p-10 md:p-14 flex flex-col lg:flex-row items-center gap-10 md:gap-16 mb-20 border border-teal-50">
          <div className="w-full lg:w-1/2">
            <div className="bg-white p-6 rounded-[2.5rem] shadow-2xl border border-teal-50/50">
              <img 
                src={bestMatch.image} 
                alt={bestMatch.name} 
                className="w-full h-[300px] md:h-[400px] object-contain transition-transform hover:scale-105 duration-700"
              />
            </div>
          </div>
          
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <div className="inline-block bg-[#2dd4bf] text-white px-5 py-2 rounded-full font-black text-[10px] tracking-widest uppercase mb-6 shadow-md">
              Top Pick: {(bestMatch.finalScore * 100).toFixed(0)}% Match
            </div>
            <h3 className="text-3xl md:text-5xl font-bold text-[#0f172a] mb-4 leading-tight">
              {bestMatch.name}
            </h3>
            <p className="text-[#1e7355] text-xl md:text-2xl font-serif italic mb-6">
              {bestMatch.brand}
            </p>
            <p className="text-slate-600 text-sm md:text-lg leading-relaxed mb-10 opacity-90">
              {bestMatch.description}
            </p>
            
            <button className="w-full sm:w-auto bg-[#0f172a] text-white px-12 py-4.5 rounded-2xl font-bold text-sm md:text-base uppercase tracking-widest hover:bg-teal-600 transition-all shadow-xl active:scale-95">
              Buy This Product
            </button>
          </div>
        </div>

        {/* --- OTHER RECOMMENDATIONS --- */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-serif font-bold mb-10 text-slate-800 text-center lg:text-left">Other Suggested Routines</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {rankedResults.slice(1, 3).map((item) => (
              <div 
                key={item.id} 
                className="flex flex-row gap-6 p-6 bg-slate-50/50 rounded-[2rem] border border-slate-100 items-center hover:bg-white hover:shadow-xl transition-all group cursor-pointer"
              >
                <div className="w-24 h-24 bg-white rounded-2xl shrink-0 p-3 shadow-sm border border-slate-50 group-hover:rotate-3 transition-transform">
                  <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                </div>
                <div className="overflow-hidden">
                  <h4 className="text-lg font-bold text-slate-800 truncate">{item.name}</h4>
                  <p className="text-[#2dd4bf] font-black text-xs uppercase tracking-widest mt-1">{(item.finalScore * 100).toFixed(0)}% Score</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* --- RESET & NAVIGATION ACTIONS --- */}
        <div className="flex flex-col items-center gap-6 mt-24 mb-10">
          <button 
            onClick={onReset}
            className="group flex items-center gap-3 bg-[#1e7355] text-white px-10 py-4.5 rounded-2xl font-bold text-sm uppercase tracking-[0.2em] hover:bg-[#15523d] transition-all shadow-lg active:scale-95"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:rotate-[-180deg] transition-transform duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Retake Hair Quiz
          </button>

          <button 
            onClick={() => {
              setStep('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-slate-400 font-black uppercase tracking-[0.25em] text-[10px] md:text-xs hover:text-[#2dd4bf] transition-all flex items-center gap-2 group"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}