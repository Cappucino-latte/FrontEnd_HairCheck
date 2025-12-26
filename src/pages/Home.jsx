import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion'; 

// Import aset 
import gambarHero from '../assets/aset1.png'; 
import imgLoss from '../assets/rontok.png';    
import imgDry from '../assets/kering.png';      
import imgDandruff from '../assets/ketombean.png';
import imgBald from '../assets/botak.png';

const Home = ({ onStartQuiz }) => {
  const [openFaq, setOpenFaq] = useState(null);

  const faqData = [
    { q: "What is HairCheck?", a: "HairCheck is an SPK-powered system that recommends the best hair care products using the SAW method." },
    { q: "How does it work?", a: "The system uses the Simple Additive Weighting (SAW) method to calculate scores based on your hair criteria." },
    { q: "Are the recommendations accurate?", a: "Yes, we use weighted criteria and product data evaluated by experts." },
    { q: "Do I need to sign up?", a: "No, you can take the quiz immediately by clicking the 'Lets Go' button." },
    { q: "Is the system free?", a: "Absolutely! Our recommendation system is free for everyone." },
    { q: "Does this replace professional advice?", a: "It's for recommendation purposes. Suggest consulting a dermatologist for severe conditions." }
  ];

  const handleImageError = (e) => {
    e.target.src = "https://placehold.co/400x500?text=Image+Not+Found";
  };

  return (
    <div className="font-sans text-slate-900 bg-white antialiased overflow-x-hidden">
      
      {/* --- HERO SECTION --- */}
      {/* Menyesuaikan min-h agar tidak terlalu "raksasa" di layar desktop */}
      <section className="relative lg:min-h-[600px] flex items-center px-4 sm:px-6 md:px-12 lg:px-16 py-12 lg:py-16 overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          
    {/* --- LEFT SIDE: TEXT CONTENT (Proportional, Balanced & Original Colors) --- */}
<div className="z-20 space-y-6 md:space-y-8 text-center lg:text-left order-2 lg:order-1 max-w-xl mx-auto lg:mx-0 self-center">
  
  {/* Badge Minimalist - Teal Theme */}
  <motion.div 
    initial={{ opacity: 0, y: -10 }}
    animate={{ opacity: 1, y: 0 }}
    className="inline-flex items-center gap-2 bg-[#ccfbf1]/60 px-3 py-1.5 rounded-full border border-[#b2ebe7] group cursor-default"
  >
    <div className="w-1.5 h-1.5 bg-[#1e7355] rounded-full animate-pulse" />
    <span className="text-[#1e7355] text-[9px] md:text-[10px] font-bold uppercase tracking-widest">
      Decision Support System
    </span>
  </motion.div>

  {/* Typography - Dengan Aksen Warna Hitam & Teal */}
  <div className="space-y-2 md:space-y-3">
    <h1 className="text-4xl sm:text-5xl lg:text-[56px] xl:text-[64px] font-serif font-bold text-slate-900 leading-[1.1] tracking-tight">
      <span className="text-slate-800">Recommended</span>
      <br />
      <span className="relative inline-block text-black italic font-normal">
        Products,
        {/* Underline Dekoratif Teal */}
        <svg className="absolute -bottom-1 left-0 w-full h-2 text-[#2dd4bf]/30 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
          <path d="M0 5 Q 25 0, 50 5 T 100 5" fill="none" stroke="currentColor" strokeWidth="4" />
        </svg>
      </span>
      <br />
      {/* Warna Teal Khas dari awal */}
      <span className="text-[#2dd4bf]">Hair Care</span>
    </h1>
  </div>

  {/* Deskripsi - Bersih & Ringan */}
  <p className="text-slate-500 leading-relaxed max-w-[90%] sm:max-w-md mx-auto lg:mx-0 text-sm md:text-base font-light tracking-wide">
    Smart recommendations for <span className="text-slate-900 font-medium">healthy hair</span>. 
    We analyze your unique needs using expert-weighted criteria for the best results.
  </p>

  {/* CTA Buttons - Dengan Aksen Orange & Teal sesuai permintaan awal */}
  <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center lg:justify-start items-center">
    {/* Tombol Sign Up (Orange/Amber) */}
    <motion.button 
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.97 }}
      className="w-full sm:w-auto bg-[#f59e0b] hover:bg-[#d97706] text-white px-8 py-3.5 rounded-xl font-bold shadow-lg shadow-amber-200/50 transition-all text-[11px] uppercase tracking-wider font-sans"
    >
      Sign Up
    </motion.button>

    {/* Tombol Let's Go (Teal/Cyan) */}
    <motion.button 
      whileHover={{ scale: 1.03, y: -2 }}
      whileTap={{ scale: 0.97 }}
      onClick={onStartQuiz}
      className="w-full sm:w-auto bg-[#57c9d6] hover:bg-slate-900 text-white px-8 py-3.5 rounded-xl font-bold shadow-lg shadow-teal-200/50 transition-all flex items-center justify-center gap-2 text-[11px] uppercase tracking-wider font-sans group"
    >
      Let's Go 
      <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
    </motion.button>
  </div>
</div>

    {/* Hero Image Container - Dioptimasi agar animasi mengikuti bentuk frame */}
<div className="relative order-1 lg:order-2 flex justify-center items-center group">
  <div className="relative w-full max-w-[320px] sm:max-w-md lg:max-w-lg aspect-square lg:h-[480px]">
    
    {/* Layer 1: Background Dekoratif */}
    <div className="absolute inset-0 bg-[#e6fffa] rounded-[30px] lg:rounded-[60px] lg:rounded-bl-[140px] transform rotate-2 transition-transform duration-700 group-hover:rotate-0 border border-[#b2ebe7]/50" />
    
    {/* Layer 2: Main Wrapper (Mengunci semua animasi di dalam lekukan) */}
    <div className="absolute inset-0 bg-gradient-to-br from-[#77f2da] to-[#2dd4bf] rounded-[30px] lg:rounded-[60px] lg:rounded-bl-[140px] shadow-xl overflow-hidden border border-white/20">
      
      {/* Animasi Partikel Background */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute -top-10 -left-10 w-40 h-40 bg-white/30 blur-3xl rounded-full"
      />

      {/* Foto Utama */}
      <motion.img 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        src={gambarHero} 
        alt="Hair Care Hero" 
        onError={handleImageError}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[92%] h-[92%] object-contain object-bottom select-none z-10"
      />

  
{/* 1. Masking Gradasi Bawah - DIPERBAIKI: Radius ditambahkan di kedua sisi bawah */}
<div 
  className="absolute bottom-0 left-0 right-0 h-32 z-20 pointer-events-none 
             bg-gradient-to-t from-[#2dd4bf] via-[#2dd4bf]/70 to-transparent
             rounded-bl-[30px] lg:rounded-bl-[140px] 
             rounded-br-[30px] lg:rounded-br-[60px]" 
  /* Penjelasan: 
     rounded-bl: Menyamakan lengkungan tajam di kiri bawah (140px).
     rounded-br: Menyamakan lengkungan halus di kanan bawah (60px).
  */
/>

{/* 2. Wave Animasi Halus (Diletakkan di dasar) */}
<motion.div 
  animate={{ x: [-20, 20, -20], y: [5, 12, 5] }}
  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
  className="absolute -bottom-10 -left-10 -right-10 h-24 bg-white/10 blur-2xl z-25 rounded-[100%]"
/>

      {/* 3. Partikel Gelembung yang Meluncur dari Dasar Lengkungan */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: 200, opacity: 0 }}
          animate={{ 
            y: [-10, -160], 
            opacity: [0, 0.8, 0],
            x: [0, (i % 2 === 0 ? 25 : -25), 0] 
          }}
          transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.7, ease: "linear" }}
          className="absolute bottom-0 bg-white/40 backdrop-blur-sm rounded-full z-30"
          style={{ 
            width: `${6 + i * 4}px`, 
            height: `${6 + i * 4}px`,
            left: `${15 + i * 15}%` 
          }}
        />
      ))}
    </div>

    {/* Floating Badge Verified */}
    <motion.div 
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.8, type: "spring" }}
      className="absolute -right-4 top-1/4 bg-white/90 backdrop-blur-md p-3 rounded-2xl shadow-xl hidden md:flex items-center gap-3 border border-teal-50 z-40"
    >
      <div className="w-9 h-9 bg-teal-500 rounded-full flex items-center justify-center text-white shadow-sm">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.64.304 1.24.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
        </svg>
      </div>
      <div className="text-left leading-tight">
        <p className="text-[9px] font-bold text-teal-600 uppercase tracking-tighter">SPK Analysis</p>
        <p className="text-xs font-black text-slate-800">SAW Optimized</p>
      </div>
    </motion.div>
  </div>
</div>

        </div>
      </section>

      {/* --- PROBLEM SECTION --- */}
      <section className="bg-[#f0fdfa] py-16 lg:py-24 px-4 sm:px-8 lg:px-20 text-center border-y border-teal-50">
        <div className="max-w-7xl mx-auto">
          <span className="bg-white text-[#1e7355] px-4 py-2 rounded-full text-[9px] font-black inline-block tracking-[0.2em] uppercase shadow-sm mb-6 border border-teal-100">
            Common Issues
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-12 italic text-[#0f172a]">
            Do you have hair problems?
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            {[
              { name: 'Hair Loss', img: imgLoss },
              { name: 'Dry Hair', img: imgDry },
              { name: 'Dandruff', img: imgDandruff },
              { name: 'Baldness', img: imgBald }
            ].map((item, idx) => (
              <motion.div 
                whileHover={{ y: -8 }}
                key={idx} 
                className="group bg-white p-3 sm:p-4 rounded-[30px] shadow-sm hover:shadow-xl transition-all duration-500 border border-transparent hover:border-teal-100"
              >
                <div className="overflow-hidden rounded-[20px] aspect-[4/5] bg-slate-50">
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <p className="pt-4 pb-1 text-[9px] sm:text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

        {/* --- FAQ SECTION --- */}
        <section className="py-16 md:py-24 px-4 md:px-20 max-w-4xl mx-auto">
        <div className="mb-8 sm:mb-12 text-center lg:text-left">
          <span className="bg-teal-100 text-[#1e7355] px-4 py-2 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-widest inline-block shadow-sm">
            User Guide & FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold mt-4 tracking-tight text-slate-800">
            General Questions
          </h2>
        </div>
        
        <div className="space-y-2 bg-white rounded-2xl shadow-lg p-3 sm:p-4 md:p-6">
          {faqData.map((item, i) => (
            <div key={i} className={`transition-all duration-300 rounded-xl ${openFaq === i ? 'bg-teal-50 px-3 sm:px-4' : 'bg-transparent hover:bg-gray-50'}`}>
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="flex justify-between items-center w-full py-3 sm:py-4 text-left group">
                <span className={`text-sm sm:text-base md:text-lg font-semibold pr-4 ${openFaq === i ? 'text-teal-600' : 'text-gray-800'}`}>{item.q}</span>
                <div className={`flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 transition-all duration-300 flex-shrink-0 ${openFaq === i ? 'rotate-45 border-red-300 bg-red-100' : 'border-teal-200 bg-teal-50'}`}>
                  <span className={`text-lg sm:text-xl leading-none font-light ${openFaq === i ? 'text-red-500' : 'text-teal-500'}`}>+</span>
                </div>
              </button>
              <AnimatePresence>
                {openFaq === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <p className="pb-4 text-gray-600 text-xs sm:text-sm md:text-base leading-relaxed pl-3 border-l-2 border-teal-300 italic">{item.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

       {/* --- MESSAGE SECTION (Sesuaikan Desain) --- */}
       <section className="px-6 md:px-10 pb-20">
        <div className="bg-[#ccfbf1] rounded-[50px] p-10 md:p-16 text-center relative max-w-5xl mx-auto overflow-hidden shadow-sm">
          
          {/* Ornamen Ikon Pesawat Kertas Melayang */}
          <div className="absolute top-6 right-8 bg-[#2dd4bf] p-3 rounded-full text-white shadow-md animate-bounce hidden md:block">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </div>

          {/* Judul Testimonial dengan gaya Italic Serif */}
          <h3 className="text-2xl md:text-3xl text-[#0f172a] font-serif font-bold max-w-xl mx-auto leading-snug italic">
            "Give us a message or testimonial for system development."
          </h3>

          <div className="mt-10 flex flex-col sm:flex-row justify-center items-stretch gap-3 max-w-xl mx-auto">
            {/* Input dengan Ikon Amplap di sisi kiri */}
            <div className="relative flex-1">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-teal-400 scale-90">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                 </svg>
              </span>
              <input 
                type="text" 
                placeholder="Type feedback..." 
                className="w-full pl-11 pr-4 py-3.5 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#2dd4bf]/20 bg-white border-none text-sm"
              />
            </div>

            {/* Tombol Send dengan warna Hijau #52B759 */}
            <button className="bg-[#52B759] hover:bg-[#45a34c] text-white px-10 py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest shadow-md transition-all active:scale-95">
              SEND MESSAGE
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;