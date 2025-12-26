import React from "react";
// Import Ikon Profesional
import { 
  Target, 
  Dna, 
  Search, 
  ClipboardCheck, 
  Cpu, 
  Sparkles 
} from "lucide-react";
import aboutImg1 from "../assets/about.png";
import aboutImg2 from "../assets/about1.png";
import aboutImg3 from "../assets/about6.png";

const About = ({ onStartQuiz }) => {
  return (
    <div className="relative bg-white font-sans text-[#0f172a] py-8 md:py-16 px-4 sm:px-6 lg:px-20 overflow-hidden min-h-screen">

      {/* ===== BACKGROUND GLOWING ORBS (UKURAN LEBIH ELEGAN & PROPORSIONAL) ===== */}
      {/* 1. Kiri Atas */}
      <div className="absolute top-[2%] -left-[5%] w-[250px] md:w-[450px] h-[250px] md:h-[450px] bg-[#2dd4bf] opacity-[0.15] blur-[80px] md:blur-[100px] rounded-full animate-pulse pointer-events-none z-0" />
      
      {/* 2. Kanan Atas */}
      <div className="absolute top-[10%] -right-[5%] w-[200px] md:w-[350px] h-[200px] md:h-[350px] bg-[#2dd4bf] opacity-[0.12] blur-[70px] md:blur-[90px] rounded-full pointer-events-none z-0" />
      
      {/* 3. Kanan Tengah */}
      <div className="absolute top-[35%] -right-[8%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[#2dd4bf] opacity-[0.1] blur-[80px] md:blur-[110px] rounded-full animate-pulse pointer-events-none z-0" />
      
      {/* 4. Tengah Kiri */}
      <div className="absolute top-[55%] -left-[8%] w-[180px] md:w-[300px] h-[180px] md:h-[300px] bg-[#2dd4bf] opacity-[0.12] blur-[60px] md:blur-[80px] rounded-full pointer-events-none z-0" />
      
      {/* 5. Kanan Bawah */}
      <div className="absolute -bottom-[5%] -right-[10%] w-[300px] md:w-[550px] h-[300px] md:h-[550px] bg-[#2dd4bf] opacity-[0.18] blur-[100px] md:blur-[120px] rounded-full animate-pulse pointer-events-none z-0" />

          {/* ===== ABOUT SECTION ===== */}
    <section className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-10 lg:gap-14 mb-16 md:mb-24 mt-6 lg:mt-0">
      <div className="w-full lg:w-1/3 relative flex justify-center">
        <div className="absolute -top-6 lg:-top-10 left-1/2 lg:left-4 -translate-x-1/2 lg:translate-x-0 bg-[#e0f7f6] text-[#2dd4bf] px-4 py-1.5 rounded-full text-[10px] md:text-[11px] font-bold flex items-center gap-2 shadow-sm z-20 whitespace-nowrap">
          ✨ Your Personalized Results
        </div>
        <img
          src={aboutImg1}
          alt="About HairChek"
          className="rounded-[2.5rem] lg:rounded-[4rem] w-3/4 sm:w-1/2 lg:w-full shadow-2xl relative z-10 border border-white/20"
        />
      </div>

      <div className="w-full lg:w-2/3 text-center lg:text-left px-2 sm:px-0">
        <h2 className="text-3xl md:text-5xl lg:text-5xl font-serif font-bold mb-4 md:mb-6 leading-tight text-slate-900">
          About <span className="text-[#2dd4bf]">HairChek</span>
        </h2>
        {/* Menambahkan text-justify di sini agar rata kanan kiri */}
        <p className="text-slate-500 leading-relaxed text-sm md:text-base lg:text-lg max-w-3xl lg:max-w-none mx-auto lg:mx-0 text-justify">
          <span className="text-[#2dd4bf] font-bold">HairChek</span> HairChek is not just a name, and it’s not just about finding the right product it’s about empowering your hair journey.
          We bridge the gap between complex ingredients and real results, 
          providing a data driven platform where transparency meets personalized care.
          Whether you are battling hair fall, managing dandruff, or 
          seeking that perfect shine, HairChek is your trusted partner in achieving hair health that lasts.
        </p>
      </div>
    </section>

      {/* ===== SECTION: FIND THE PERFECT HAIR CARE ===== */}
      <section className="relative z-10 max-w-7xl mx-auto px-2 sm:px-6 lg:px-10 py-10 lg:py-20 flex flex-col lg:flex-row items-center gap-10 lg:gap-12">
        <div className="w-full lg:w-1/2 flex flex-col justify-center text-center lg:text-left">
          <h2 className="text-3xl md:text-5xl lg:text-5xl font-serif font-bold leading-tight mb-4 md:mb-6">
            <span className="text-[#2dd4bf]">Find the Perfect Hair</span> <br className="hidden md:block" />
            <span className="text-slate-800">Care Products for You</span>
          </h2>

          <p className="text-slate-700 text-base md:text-xl leading-relaxed font-medium">
            Our recommendation system utilizes the{" "}
            <span className="text-[#2dd4bf] font-bold">
                Simple Additive Weighting (SAW)
            </span>{" "}
            method to analyze your unique hair condition and provide product 
            suggestions perfectly tailored to your needs.
          </p>
        </div>

        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end items-center">
            <div className="relative w-full max-w-[180px] md:max-w-[280px] p-2 bg-white rounded-[1.5rem] md:rounded-[2rem] shadow-2xl border border-slate-100 overflow-hidden">
              <img
                  src={aboutImg3}
                  alt="Hair Care Products"
                  className="rounded-[1.3rem] md:rounded-[1.8rem] w-full h-full object-cover transition-transform hover:scale-105 duration-700"
              />
            </div>
        </div>
      </section>

      {/* ===== CORE FEATURES ===== */}
      <section className="relative z-10 max-w-7xl mx-auto mb-16 md:mb-32 pt-12 lg:pt-20"> 
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-center mb-10 md:mb-16 leading-tight">
            Core <span className="text-[#2dd4bf]">Features</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            <FeatureCard
              icon={<ClipboardCheck className="text-white" size={24} />}
              title="5 Criteria"
              desc="Evaluates multiple hair factors such as hair fall, dandruff, and dryness."
            />
            <FeatureCard
              icon={<Cpu className="text-white" size={24} />}
              title="SAW Method"
              desc="Applies a weighted algorithm to rank products objectively."
            />
            <FeatureCard
              icon={<Sparkles className="text-white" size={24} />}
              title="Curated Selection"
              desc="Recommends high-quality products selected based on your profile."
            />
        </div>
      </section>

      {/* ===== WHY CHOOSE HAIRCHEK ===== */}
      <section className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-16 mb-20 md:mb-36">
        <div className="w-full lg:w-1/2 order-2 lg:order-1 text-center lg:text-left">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-8 lg:mb-10 leading-tight">
              Why Choose <span className="text-[#2dd4bf]">HairChek?</span>
            </h2>

            <div className="space-y-6 md:space-y-8 max-w-2xl mx-auto lg:mx-0">
              <WhyItem
                  icon={<Target size={22} />}
                  title="Objective Analysis"
                  desc="Mathematical models instead of subjective assumptions."
                  color="bg-emerald-400"
              />
              <WhyItem
                  icon={<Dna size={22} />}
                  title="Personalized Match"
                  desc="Tailored based on your unique hair condition."
                  color="bg-teal-400"
              />
              <WhyItem
                  icon={<Search size={22} />}
                  title="Efficient Search"
                  desc="Quickly filters options into clear recommendations."
                  color="bg-slate-900"
              />
            </div>
        </div>

        <div className="w-full lg:w-1/2 flex justify-center order-1 lg:order-2">
            <div className="p-2.5 bg-white rounded-[2rem] md:rounded-[3rem] shadow-2xl relative max-w-[260px] md:max-w-[380px] border border-slate-50">
              <div className="absolute inset-0 bg-[#2dd4bf] opacity-10 blur-[40px] md:blur-[50px] -z-10 rounded-full" />
              <img
                  src={aboutImg2}
                  alt="Choice"
                  className="rounded-[1.7rem] md:rounded-[2.7rem] w-full shadow-lg relative z-10"
              />
            </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="relative z-10 max-w-5xl mx-auto px-2 sm:px-4 mb-12">
        <div className="bg-[#ccfbf1]/60 backdrop-blur-xl rounded-[1.5rem] md:rounded-[2.5rem] p-8 md:p-14 text-center border border-white/50 shadow-2xl overflow-hidden relative">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#2dd4bf] opacity-15 blur-3xl rounded-full" />
          <h3 className="text-2xl md:text-3xl font-serif font-bold text-slate-800 mb-6 md:mb-10 leading-tight relative z-10">
            Ready to discover your perfect hair routine?
          </h3>
          <button
            onClick={onStartQuiz}
            className="w-full sm:w-auto bg-[#2dd4bf] hover:bg-[#14b8a6] text-white px-10 md:px-14 py-4 rounded-2xl font-bold text-lg md:text-xl shadow-xl shadow-teal-500/20 transition-all active:scale-[0.97] relative z-10"
          >
            Start Quiz
          </button>
        </div>
      </section>
    </div>
  );
};

/* ===== HELPER COMPONENTS ===== */
const FeatureCard = ({ icon, title, desc }) => (
  <div className="relative group h-full">
    <div className="absolute -bottom-2 md:-bottom-3 -left-2 md:-left-3 w-10 md:w-12 h-10 md:h-12 bg-[#2dd4bf] rounded-tr-2xl rounded-bl-2xl -z-10 transition-transform group-hover:scale-110 opacity-70" />
    <div className="bg-white/80 backdrop-blur-md p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] shadow-xl text-center h-full border border-slate-50 hover:shadow-2xl transition-all duration-500">
      <div className="w-12 h-12 bg-[#2dd4bf] rounded-2xl mb-5 shadow-lg shadow-teal-100 flex items-center justify-center mx-auto">
        {icon}
      </div>
      <h4 className="text-lg md:text-xl font-bold mb-3 text-slate-800">{title}</h4>
      <p className="text-slate-400 text-xs md:text-sm leading-relaxed border-t border-slate-50 pt-5">
        {desc}
      </p>
    </div>
  </div>
);

const WhyItem = ({ icon, title, desc, color }) => (
  <div className="flex flex-col sm:flex-row gap-4 md:gap-6 items-center lg:items-start text-center sm:text-left">
    <div className={`shrink-0 w-11 h-11 ${color} rounded-2xl flex items-center justify-center text-white shadow-lg transition-transform hover:scale-110`}>
      {icon}
    </div>
    <div>
      <h4 className="font-bold text-slate-800 mb-1.5 text-base md:text-lg">{title}</h4>
      <p className="text-slate-400 text-xs md:text-sm leading-relaxed max-w-md">{desc}</p>
    </div>
  </div>
);

export default About;