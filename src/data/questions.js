import imgLurus from '../assets/lurus.png';
import imgWavy from '../assets/gelombang.png';
import imgCurly from '../assets/keriting.png';
import imgCoily from '../assets/kribo.png';

export const questions = [
  {
    id: 1,
    question: "What is your hair type?",
    criteria: "C1",
    options: [
      { text: "Straight", description: "Hair that lies flat", image: imgLurus, value: 1 },
      { text: "Wavy", description: "S-shaped waves", image: imgWavy, value: 3 },
      { text: "Curly", description: "Spiral curls", image: imgCurly, value: 5 },
      { text: "Coily", description: "Tight curls", image: imgCoily, value: 5 }
    ],
  },
  {
    id: 2,
    question: "What best describes your scalp?",
    criteria: "C2",
    options: [
      { text: "Normal", description: "Balanced", value: 3 },
      { text: "Oily", description: "Gets greasy quickly", value: 5 },
      { text: "Dry", description: "Flaky feeling", value: 1 },
      { text: "Sensitive", description: "Easily irritated", value: 2 }
    ],
  },
  {
    id: 3,
    question: "What are your main hair concerns?",
    subText: "(Select all that apply)", 
    criteria: "C3",
    type: "multiple", // Penanda untuk checkbox
    options: [
      { text: "Frizz", value: 301 },             // Value unik agar tidak terklik semua
      { text: "Damage/Breakage", value: 302 },   // Value unik
      { text: "Dryness", value: 303 },           // Value unik
      { text: "Thinning/Volume", value: 304 },   // Value unik
      { text: "Dullness/Lack of Shine", value: 305 }, 
      { text: "Dandruff", value: 306 }
    ],
  },
  {
    id: 4,
    question: "What is your primary hair goal?",
    criteria: "C4",
    options: [
      { text: "Deep Hydration", value: 5 },
      { text: "Repair & Strengthen", value: 5 },
      { text: "Volume & Thickness", value: 5 },
      { text: "Smoothness & Shine", value: 5 }
    ],
  },
  {
    id: 5,
    question: "How often do you wash your hair?",
    criteria: "C5",
    options: [
      { 
        text: "Daily", 
        description: "", 
        value: 5 
      },
      { 
        text: "2-3 times per week", 
        description: "", 
        value: 3 
      },
      { 
        text: "Once a week", 
        description: "", 
        value: 2 
      },
      { 
        text: "Less than once a week", 
        description: "", 
        value: 1 
      }
    ],
  },
  {
    id: 6,
    question: "How often do you use heat styling tools?",
    criteria: "C6",
    options: [
      { 
        text: "Daily", 
        description: "", 
        value: 5 
      },
      { 
        text: "Several times a week", 
        description: "", 
        value: 4 
      },
      { 
        text: "Occasionally", 
        description: "", 
        value: 2 
      },
      { 
        text: "Rarely or never", 
        description: "", 
        value: 1 
      }
    ],
  },
];