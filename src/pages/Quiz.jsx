import { useState } from 'react';
import { questions } from '../data/questions';
import { useQuiz } from '../context/QuizContext';

export default function Quiz({ onFinish }) {
  const [currentStep, setCurrentStep] = useState(0);
  const { updateAnswer, answers } = useQuiz();
  const currentQuestion = questions[currentStep];

  const savedData = answers[currentQuestion.criteria];
  
  const selectedValues = currentQuestion.type === "multiple" 
    ? (Array.isArray(savedData?.value) ? savedData.value : [])
    : [];

  const handleSelect = (option) => {
    if (currentQuestion.type === "multiple") {
      const isAlreadySelected = selectedValues.includes(option.value);
      let newValues, newLabels;

      if (isAlreadySelected) {
        newValues = selectedValues.filter(v => v !== option.value);
        newLabels = (savedData?.label || []).filter(l => l !== option.text);
      } else {
        newValues = [...selectedValues, option.value];
        newLabels = [...(savedData?.label || []), option.text];
      }
      updateAnswer(currentQuestion.criteria, newValues, newLabels);
    } else {
      updateAnswer(currentQuestion.criteria, option.value, option.text);
    }
  };

  const progress = ((currentStep + 1) / questions.length) * 100;

  return (
    // Responsive Padding: py-6 di mobile, py-16 di desktop
    <div className="min-h-screen bg-white py-6 md:py-16 px-4 flex flex-col items-center font-sans overflow-x-hidden">
      <div className="w-full max-w-4xl">
        
        {/* Progress Bar */}
        <div className="w-full h-1.5 bg-gray-200 rounded-full mb-8 md:mb-12 overflow-hidden">
          <div className="h-full bg-[#1e7355] transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>

        {/* Judul Pertanyaan - Responsive Text Scaling */}
        <div className="text-center mb-8 md:mb-10">
          <span className="text-[#1e7355] font-bold text-xs md:text-sm tracking-widest uppercase block mb-2">
            Question {currentStep + 1} of {questions.length}
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-serif font-bold leading-tight px-2">
            {currentQuestion.question}
            {currentQuestion.subText && (
              <span className="block text-lg md:text-xl text-[#1e7355] mt-2 italic font-sans">{currentQuestion.subText}</span>
            )}
          </h2>
        </div>

        {/* List Pilihan Jawaban - Grid Dinamis */}
        {/* Jika ada gambar, gunakan 2 kolom di tablet/desktop agar tidak terlalu panjang ke bawah */}
        <div className={`grid gap-3 md:gap-4 mb-8 md:mb-12 
          ${currentQuestion.options[0].image ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-1' : 'grid-cols-1'}
        `}>
          {currentQuestion.options.map((option, index) => {
            const isActive = currentQuestion.type === "multiple"
              ? selectedValues.includes(option.value)
              : savedData?.label === option.text;
            
            return (
              <button
                key={index}
                onClick={() => handleSelect(option)}
                className={`group relative flex items-center w-full transition-all duration-300 rounded-[1.5rem] md:rounded-[2rem] border-2 overflow-hidden
                  ${isActive 
                    ? 'border-[#0047FF] bg-[#D1E1F3] shadow-md' 
                    : 'border-transparent bg-[#63e6be] hover:brightness-105 shadow-sm' 
                  }`}
              >
                {/* TAMPILAN DENGAN FOTO */}
                {option.image ? (
                  // Ukuran foto mengecil di mobile (w-20), membesar di desktop (w-32)
                  <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 shrink-0 overflow-hidden border-r border-black/5 bg-white">
                    <img 
                      src={option.image} 
                      alt={option.text} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  /* INDIKATOR KOTAK/BULAT - Responsive Padding */
                  <div className="pl-4 md:pl-10 py-4 md:py-6">
                    <div className={`w-6 h-6 md:w-8 md:h-8 flex items-center justify-center border-[2px] md:border-[3px] border-[#0f172a] bg-transparent
                      ${currentQuestion.type === "multiple" ? 'rounded-md' : 'rounded-full'}`}>
                      {isActive && (
                        currentQuestion.type === "multiple" ? (
                          <svg className="w-4 h-4 md:w-5 md:h-5" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="4">
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg>
                        ) : (
                          <div className="w-2.5 h-2.5 md:w-4 md:h-4 bg-black rounded-full" />
                        )
                      )}
                    </div>
                  </div>
                )}
                
                {/* Teks Opsi - Responsive Padding & Text Size */}
                <div className="flex-1 text-left px-4 md:px-8 py-3 md:py-4">
                  <h4 className="text-lg md:text-2xl font-bold text-black leading-tight">
                    {option.text}
                  </h4>
                  {option.description && (
                    <p className="text-[#1a4d2e] text-xs md:text-lg font-semibold opacity-90 line-clamp-2">
                      {option.description}
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Navigasi - Responsive Flex Layout */}
        <div className="flex flex-row justify-between sm:justify-end gap-3 md:gap-4 mt-auto">
          <button 
            onClick={() => setCurrentStep(prev => prev - 1)} 
            disabled={currentStep === 0}
            className="flex-1 sm:flex-none px-6 md:px-10 py-3 md:py-4 bg-[#34a053] text-white rounded-[1.5rem] md:rounded-[2rem] text-xs md:text-base font-bold uppercase tracking-widest disabled:opacity-0 transition-all"
          >
            Back
          </button>
          
          <button
            onClick={() => currentStep === questions.length - 1 ? onFinish() : setCurrentStep(prev => prev + 1)}
            disabled={!savedData || (currentQuestion.type === "multiple" && selectedValues.length === 0)}
            className="flex-1 sm:flex-none px-8 md:px-20 py-3 md:py-4 bg-[#1e7355] text-white rounded-[1.5rem] md:rounded-[2rem] text-xs md:text-base font-bold uppercase tracking-widest shadow-lg disabled:bg-slate-200 transition-all transform active:scale-95"
          >
            {currentStep === questions.length - 1 ? 'Finish' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
}