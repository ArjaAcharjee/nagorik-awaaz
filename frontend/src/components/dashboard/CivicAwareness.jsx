import { useState } from "react";
import { Recycle, Construction, Users } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext.jsx";

function CivicAwareness() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { language } = useLanguage();

  const translations = {
    english: {
      heading: "Civic Awareness",
      cards: [
        {
          title: "Keep Your\nSurroundings Clean",
          description: "A cleaner city is a healthier city.",
        },
        {
          title: "Report Road Issues",
          description: "Help make roads safe for everyone.",
        },
        {
          title: "Be a Responsible Citizen",
          description: "Your voice matters!",
        },
      ],
    },
    bengali: {
      heading: "নাগরিক সচেতনতা",
      cards: [
        {
          title: "নিজের চারপাশ\nপরিষ্কার রাখুন",
          description: "পরিচ্ছন্ন শহর মানেই সুস্থ শহর।",
        },
        {
          title: "রাস্তার সমস্যা জানান",
          description: "সবার জন্য রাস্তা নিরাপদ করতে সাহায্য করুন।",
        },
        {
          title: "দায়িত্বশীল নাগরিক হন",
          description: "আপনার মতামত গুরুত্বপূর্ণ!",
        },
      ],
    },
    hindi: {
      heading: "नागरिक जागरूकता",
      cards: [
        {
          title: "अपने आसपास\nसाफ-सफाई रखें",
          description: "स्वच्छ शहर एक स्वस्थ शहर है।",
        },
        {
          title: "सड़क की समस्याएँ बताएँ",
          description: "सभी के लिए सड़कों को सुरक्षित बनाने में मदद करें।",
        },
        {
          title: "जिम्मेदार नागरिक बनें",
          description: "आपकी आवाज़ मायने रखती है!",
        },
      ],
    },
  };

  const words = translations[language] || translations.english;

  const cards = [
    {
      icon: Recycle,
    },
    {
      icon: Construction,
    },
    {
      icon: Users,
    },
  ].map((card, index) => ({
    ...card,
    ...words.cards[index],
  }));

  const nextCard = () => {
    setCurrentIndex((prev) => (prev + 1) % cards.length);
  };

  const prevCard = () => {
    setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-semibold text-slate-900 dark:text-white">
          {words.heading}
        </h3>

        <div className="flex gap-2">
          <button
            onClick={prevCard}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
          >
            <svg
              className="w-5 h-5 text-slate-600 dark:text-slate-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          <button
            onClick={nextCard}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
          >
            <svg
              className="w-5 h-5 text-slate-600 dark:text-slate-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {cards.map((card, index) => {
          const Icon = card.icon;

          return (
            <div
              key={index}
              className={`p-4 rounded-xl transition-all ${
                index === currentIndex
                  ? "bg-emerald-50 dark:bg-emerald-900/20 border-2 border-emerald-500"
                  : "bg-slate-50 dark:bg-slate-700/50 border-2 border-transparent"
              }`}
            >
              <div className="mb-3">
                <Icon
                  size={30}
                  strokeWidth={1.8}
                  className="text-emerald-600 dark:text-emerald-400"
                />
              </div>

              <h4 className="font-semibold text-slate-900 dark:text-white text-sm mb-2 whitespace-pre-line">
                {card.title}
              </h4>

              <p className="text-xs text-slate-600 dark:text-slate-400">
                {card.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default CivicAwareness;
