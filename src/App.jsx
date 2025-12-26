// src/App.jsx
import { useState, useCallback } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer'; 
import Home from './pages/Home';
import About from './pages/About';
import Quiz from './pages/Quiz';
import Result from './pages/Result';
import { QuizProvider, useQuiz } from './context/QuizContext';

// Komponen Wrapper agar kita bisa menggunakan useQuiz di dalam App
function AppContent() {
  const [step, setStep] = useState('home');
  const { resetQuiz } = useQuiz();

  // Fungsi untuk mengulang kuis dari awal (Step 1)
  const handleRetakeQuiz = useCallback(() => {
    resetQuiz(); // Reset jawaban di global state
    setStep('quiz'); // Pindah ke halaman kuis
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [resetQuiz]);

  // Fungsi untuk kembali ke home dan membersihkan data (Opsional)
  const handleGoHome = useCallback(() => {
    resetQuiz(); 
    setStep('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [resetQuiz]);

  return (
    <div className="flex flex-col min-h-screen bg-white font-sans text-[#0f172a]">
      {/* Navbar sekarang menggunakan handleGoHome agar data bersih saat klik logo/home */}
      <Navbar setStep={setStep} />
      
      <main className="flex-grow">
        {step === 'home' && (
          <Home onStartQuiz={() => setStep('quiz')} />
        )}
        
        {step === 'about' && (
          <About />
        )}
        
        {step === 'quiz' && (
          <Quiz onFinish={() => {
            setStep('result');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }} />
        )}
        
        {step === 'result' && (
          <Result 
            onReset={handleRetakeQuiz} 
            setStep={setStep} 
          />
        )}
      </main>

      <Footer setStep={setStep} />
    </div>
  );
}

// Main App tetap membungkus dengan Provider
function App() {
  return (
    <QuizProvider>
      <AppContent />
    </QuizProvider>
  );
}

export default App;