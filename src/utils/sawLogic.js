export const calculateSAW = (userAnswers, products, weights) => {
    const maxScore = 5; // Nilai tertinggi per kriteria di kuis
  
    const ranked = products.map((product) => {
      let finalV = 0;
  
      Object.keys(weights).forEach((crit) => {
        const w = weights[crit];
        const userValue = userAnswers[crit]?.value || 0;
        const productScore = product.scores[crit];
  
        // Menghitung kedekatan profil produk dengan preferensi user
        // Semakin kecil selisih antara jawaban user dan skor produk, semakin tinggi nilainya
        const r_ij = 1 - (Math.abs(userValue - productScore) / maxScore);
        
        finalV += (w * r_ij);
      });
  
      return { ...product, finalScore: finalV };
    });
  
    // Urutkan dari yang paling mendekati 1.0 (Best Match)
    return ranked.sort((a, b) => b.finalScore - a.finalScore);
  };