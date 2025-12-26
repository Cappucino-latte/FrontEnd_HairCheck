// src/data/products.js
export const products = [
    {
      id: 1,
      name: "Moisture Surge Shampoo",
      brand: "HairCare Pro",
      image: "../assets/product1.png",
      description: "Perfect for deep hydration and dry scalps.",
      scores: { C1: 1, C2: 1, C3: 5, C4: 5, C5: 2, C6: 3 } 
    },
    {
      id: 2,
      name: "Oil Control Revive",
      brand: "Pure Scalp",
      image: "../assets/product2.png",
      description: "Specially formulated for oily scalps and daily washing.",
      scores: { C1: 3, C2: 5, C3: 3, C4: 3, C5: 5, C6: 2 }
    },
    {
      id: 3,
      name: "Keratin Repair Mask",
      brand: "Luxe Hair",
      image: "../assets/product3.png",
      description: "Best for damaged hair and frequent heat styling.",
      scores: { C1: 5, C2: 3, C3: 5, C4: 5, C5: 3, C6: 5 }
    }
  ];
  
  // Bobot Kriteria (Total harus 1 atau 100%)
  export const weights = {
    C1: 0.15, 
    C2: 0.20, 
    C3: 0.25, 
    C4: 0.20, 
    C5: 0.10, 
    C6: 0.10  
  };