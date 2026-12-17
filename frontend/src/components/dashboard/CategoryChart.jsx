import { useLanguage } from "../../context/LanguageContext.jsx";

function CategoryChart({ reports = [] }) {
  const { language } = useLanguage();

  const translations = {
    english: {
      heading: "Issues by Category",
      total: "Total",
      categories: {
        "Road / Pothole": "Road / Pothole",
        "Street Light": "Street Light",
        Garbage: "Garbage",
        "Water Supply": "Water Supply",
        Others: "Others",
      },
    },
    bengali: {
      heading: "বিভাগ অনুযায়ী সমস্যা",
      total: "মোট",
      categories: {
        "Road / Pothole": "রাস্তা / গর্ত",
        "Street Light": "রাস্তার আলো",
        Garbage: "আবর্জনা",
        "Water Supply": "জল সরবরাহ",
        Others: "অন্যান্য",
      },
    },
    hindi: {
      heading: "श्रेणी के अनुसार समस्याएँ",
      total: "कुल",
      categories: {
        "Road / Pothole": "सड़क / गड्ढा",
        "Street Light": "स्ट्रीट लाइट",
        Garbage: "कचरा",
        "Water Supply": "जल आपूर्ति",
        Others: "अन्य",
      },
    },
  };

  const words = translations[language] || translations.english;

  const categories = [
    { name: "Road / Pothole", color: "#10b981" },
    { name: "Street Light", color: "#f59e0b" },
    { name: "Garbage", color: "#3b82f6" },
    { name: "Water Supply", color: "#8b5cf6" },
    { name: "Others", color: "#64748b" },
  ].map((category) => ({
    ...category,
    value: reports.filter((report) => report.category === category.name).length,
  }));

  const total = reports.length;
  const circumference = 2 * Math.PI * 40;

  let cumulativePercent = 0;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
      {/* HEADER */}
      <div className="mb-6 flex items-center justify-between">
        <h3 className="font-semibold text-slate-900 dark:text-white">
          {words.heading}
        </h3>
      </div>

      {/* DONUT CHART */}
      <div className="flex items-center justify-center">
        <div className="relative">
          <svg
            width="200"
            height="200"
            viewBox="0 0 200 200"
            className="-rotate-90"
          >
            {/* Background Circle */}
            <circle
              cx="100"
              cy="100"
              r="40"
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="20"
              className="dark:stroke-slate-700"
            />

            {/* Data Segments */}
            {total > 0 &&
              categories.map((category, index) => {
                if (category.value === 0) return null;

                const percent = (category.value / total) * 100;
                const dashArray = (percent / 100) * circumference;
                const dashOffset = -(cumulativePercent / 100) * circumference;

                cumulativePercent += percent;

                return (
                  <circle
                    key={index}
                    cx="100"
                    cy="100"
                    r="40"
                    fill="none"
                    stroke={category.color}
                    strokeWidth="20"
                    strokeDasharray={`${dashArray} ${circumference}`}
                    strokeDashoffset={dashOffset}
                    strokeLinecap="butt"
                  />
                );
              })}
          </svg>

          {/* CENTER TEXT */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-slate-900 dark:text-white">
              {total}
            </span>

            <span className="text-sm text-slate-600 dark:text-slate-400">
              {words.total}
            </span>
          </div>
        </div>
      </div>

      {/* LEGEND */}
      <div className="mt-6 space-y-3">
        {categories.map((category) => (
          <div
            key={category.name}
            className="flex items-center justify-between text-sm"
          >
            <div className="flex items-center gap-2">
              <div
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: category.color }}
              />

              <span className="text-slate-700 dark:text-slate-300">
                {words.categories[category.name]}
              </span>
            </div>

            <span className="font-medium text-slate-900 dark:text-white">
              {category.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CategoryChart;
