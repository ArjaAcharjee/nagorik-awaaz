import heroBg from "../../assets/hero-bg.png";
import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext.jsx";

function PromoBanner() {
  const { language } = useLanguage();

  const translations = {
    english: {
      heading: "Small Actions Make a Big Difference",
      description: "Report. Track. Resolve. For a better Kolkata.",
      button: "Get Started",
    },
    bengali: {
      heading: "ছোট ছোট উদ্যোগেই আসে বড় পরিবর্তন",
      description:
        "অভিযোগ জানান। অগ্রগতি দেখুন। সমাধান করুন। উন্নত কলকাতার জন্য।",
      button: "শুরু করুন",
    },
    hindi: {
      heading: "छोटे प्रयास बड़ा बदलाव लाते हैं",
      description:
        "शिकायत दर्ज करें। ट्रैक करें। समाधान पाएं। बेहतर कोलकाता के लिए।",
      button: "शुरू करें",
    },
  };

  const words = translations[language] || translations.english;

  return (
    <div
      className="relative rounded-2xl overflow-hidden shadow-lg"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/90 to-emerald-700/80" />

      <div className="relative p-8 sm:p-12">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="text-white">
            <h2 className="text-2xl sm:text-3xl font-bold mb-2">
              {words.heading}
            </h2>
            <p className="text-emerald-100 text-sm sm:text-base mb-4">
              {words.description}
            </p>
            <Link
              to="/report"
              className="inline-flex items-center gap-2 bg-white text-emerald-700 px-6 py-3 rounded-xl font-semibold hover:bg-emerald-50 transition-colors"
            >
              {words.button}
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </Link>
          </div>

          <div className="text-5xl">🌱</div>
        </div>
      </div>
    </div>
  );
}

export default PromoBanner;
