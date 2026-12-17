import { useLanguage } from "../../context/LanguageContext";

function ConfidenceBar({ value }) {
  return (
    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
      <div
        className="h-full rounded-full bg-purple-600 transition-all duration-500"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}

function AISuggestion({ suggestion, onApplySuggestion }) {
  const { language } = useLanguage();

  const translations = {
    english: {
      title: "AI Suggestion",
      emptyMessage: "AI analysis will appear after you describe your issue.",
      description:
        "Our AI analyzes your issue and suggests the best category, priority and possible duplicates.",
      suggestedCategory: "Suggested Category",
      suggestedPriority: "Suggested Priority",
      notAvailable: "Not available",
      confidence: "Confidence",
      reasoning: "AI Reasoning",
      apply: "✨ Apply AI Suggestions",
      categories: {
        "Road / Pothole": "Road / Pothole",
        "Street Light": "Street Light",
        Garbage: "Garbage",
        "Water Supply": "Water Supply",
        Others: "Others",
      },
      priorities: {
        Low: "Low",
        Medium: "Medium",
        High: "High",
        Critical: "Critical",
      },
    },

    bengali: {
      title: "AI পরামর্শ",
      emptyMessage: "আপনার সমস্যার বিবরণ দেওয়ার পর AI বিশ্লেষণ দেখানো হবে।",
      description:
        "আমাদের AI আপনার সমস্যাটি বিশ্লেষণ করে উপযুক্ত ক্যাটাগরি, অগ্রাধিকার এবং সম্ভাব্য একই ধরনের অভিযোগের পরামর্শ দেয়।",
      suggestedCategory: "প্রস্তাবিত ক্যাটাগরি",
      suggestedPriority: "প্রস্তাবিত অগ্রাধিকার",
      notAvailable: "পাওয়া যায়নি",
      confidence: "নির্ভরযোগ্যতা",
      reasoning: "AI বিশ্লেষণ",
      apply: "✨ AI পরামর্শ গ্রহণ করুন",
      categories: {
        "Road / Pothole": "রাস্তা / গর্ত",
        "Street Light": "রাস্তার আলো",
        Garbage: "আবর্জনা",
        "Water Supply": "জল সরবরাহ",
        Others: "অন্যান্য",
      },
      priorities: {
        Low: "কম",
        Medium: "মাঝারি",
        High: "উচ্চ",
        Critical: "অতি জরুরি",
      },
    },

    hindi: {
      title: "AI सुझाव",
      emptyMessage: "आपकी समस्या का विवरण देने के बाद AI विश्लेषण दिखाई देगा।",
      description:
        "हमारा AI आपकी समस्या का विश्लेषण करके सही श्रेणी, प्राथमिकता और संभावित समान शिकायतों का सुझाव देता है।",
      suggestedCategory: "सुझाई गई श्रेणी",
      suggestedPriority: "सुझाई गई प्राथमिकता",
      notAvailable: "उपलब्ध नहीं",
      confidence: "विश्वसनीयता",
      reasoning: "AI विश्लेषण",
      apply: "✨ AI सुझाव लागू करें",
      categories: {
        "Road / Pothole": "सड़क / गड्ढा",
        "Street Light": "स्ट्रीट लाइट",
        Garbage: "कचरा",
        "Water Supply": "जल आपूर्ति",
        Others: "अन्य",
      },
      priorities: {
        Low: "कम",
        Medium: "मध्यम",
        High: "उच्च",
        Critical: "अत्यंत जरूरी",
      },
    },
  };

  const t = translations[language] || translations.english;

  if (!suggestion) {
    return (
      <div className="rounded-2xl border border-purple-200 bg-gradient-to-br from-purple-50 to-blue-50 p-6 dark:border-purple-800 dark:from-purple-900/20 dark:to-blue-900/20">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 dark:bg-purple-900/50">
            <span className="text-xl">🤖</span>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white">
              {t.title}
            </h3>

            <p className="text-xs text-slate-600 dark:text-slate-400">
              {t.emptyMessage}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-purple-200 bg-gradient-to-br from-purple-50 to-blue-50 p-6 dark:border-purple-800 dark:from-purple-900/20 dark:to-blue-900/20">
      {/* Header */}
      <div className="mb-5 flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-100 dark:bg-purple-900/50">
          <span className="text-xl">🤖</span>
        </div>

        <div>
          <h3 className="font-semibold text-slate-900 dark:text-white">
            {t.title}
          </h3>

          <p className="mt-1 text-xs leading-5 text-slate-600 dark:text-slate-400">
            {t.description}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Category */}
        <div className="rounded-xl bg-white p-4 dark:bg-slate-800">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {t.suggestedCategory}
              </p>

              <p className="mt-1 font-semibold text-slate-900 dark:text-white">
                {t.categories[suggestion.category] ||
                  suggestion.category ||
                  t.notAvailable}
              </p>
            </div>

            <div className="shrink-0 text-right">
              <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                {suggestion.categoryConfidence ?? 0}%
              </p>

              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t.confidence}
              </p>
            </div>
          </div>

          <ConfidenceBar value={suggestion.categoryConfidence ?? 0} />
        </div>

        {/* Priority */}
        <div className="rounded-xl bg-white p-4 dark:bg-slate-800">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {t.suggestedPriority}
              </p>

              <p
                className={`mt-1 font-semibold ${
                  suggestion.priority === "High" ||
                  suggestion.priority === "Critical"
                    ? "text-red-600 dark:text-red-400"
                    : suggestion.priority === "Medium"
                      ? "text-orange-600 dark:text-orange-400"
                      : "text-emerald-600 dark:text-emerald-400"
                }`}
              >
                {t.priorities[suggestion.priority] ||
                  suggestion.priority ||
                  t.notAvailable}
              </p>
            </div>

            <div className="shrink-0 text-right">
              <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                {suggestion.priorityConfidence ?? 0}%
              </p>

              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t.confidence}
              </p>
            </div>
          </div>

          <ConfidenceBar value={suggestion.priorityConfidence ?? 0} />
        </div>

        {/* Reasoning */}
        {suggestion.reasoning && (
          <div className="rounded-xl bg-white p-4 dark:bg-slate-800">
            <p className="mb-2 text-sm font-medium text-slate-600 dark:text-slate-400">
              {t.reasoning}
            </p>

            <p className="text-sm leading-6 text-slate-700 dark:text-slate-300">
              {suggestion.reasoning}
            </p>
          </div>
        )}

        {/* Apply */}
        {onApplySuggestion && (
          <button
            type="button"
            onClick={onApplySuggestion}
            className="
              w-full
              rounded-xl
              bg-purple-600
              py-3
              font-medium
              text-white
              transition
              hover:bg-purple-700
              active:scale-[0.99]
            "
          >
            {t.apply}
          </button>
        )}
      </div>
    </div>
  );
}

export default AISuggestion;
