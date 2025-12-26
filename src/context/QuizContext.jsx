import React, { createContext, useContext, useState, useCallback } from 'react';

const QuizContext = createContext();

export const QuizProvider = ({ children }) => {
  const [answers, setAnswers] = useState({});

  /**
   * Mengupdate jawaban berdasarkan kriteria (C1, C2, dst)
   * Menggunakan useCallback untuk stabilitas performa jika di-pass ke komponen memo
   */
  const updateAnswer = useCallback((criteria, value, label) => {
    setAnswers((prev) => ({
      ...prev,
      [criteria]: { value, label },
    }));
  }, []);

  /**
   * Menghapus semua jawaban untuk mengulang kuis dari awal
   */
  const resetQuiz = useCallback(() => {
    setAnswers({});
  }, []);

  // Mengecek apakah semua kriteria penting sudah diisi (Opsional: untuk validasi button finish)
  const isQuizComplete = (requiredCriteria) => {
    return requiredCriteria.every(c => answers[c] !== undefined);
  };

  return (
    <QuizContext.Provider value={{ answers, updateAnswer, resetQuiz, isQuizComplete }}>
      {children}
    </QuizContext.Provider>
  );
};

export const useQuiz = () => {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error('useQuiz must be used within a QuizProvider');
  }
  return context;
};