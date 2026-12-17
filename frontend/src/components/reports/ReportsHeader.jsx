import { useLanguage } from "../../context/LanguageContext";

function ReportsHeader({ searchQuery, onSearchChange }) {
  const { language } = useLanguage();

  const translations = {
    english: {
      myReports: "My Reports",
      description: "Track the status of all issues you have reported.",
      search: "Search by title, location or ID...",
      filters: "Filters",
    },
    bengali: {
      myReports: "আমার রিপোর্ট",
      description: "আপনার জমা দেওয়া সমস্ত সমস্যার অবস্থা ট্র্যাক করুন।",
      search: "শিরোনাম, অবস্থান বা ID দিয়ে খুঁজুন...",
      filters: "ফিল্টার",
    },
    hindi: {
      myReports: "मेरी रिपोर्ट",
      description: "आपके द्वारा दर्ज की गई सभी समस्याओं की स्थिति ट्रैक करें।",
      search: "शीर्षक, स्थान या ID से खोजें...",
      filters: "फ़िल्टर",
    },
  };

  const t = translations[language] || translations.english;

  return (
    <div className="mb-6">
      {/* Breadcrumb */}
      <div className="mb-3 flex items-center gap-2 text-sm">
        <span className="text-slate-500 dark:text-slate-400">🏠</span>

        <span className="text-slate-400">›</span>

        <span className="font-medium text-emerald-600 dark:text-emerald-400">
          {t.myReports}
        </span>
      </div>

      {/* Title + Search */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        {/* Title */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            {t.myReports}
          </h1>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 sm:text-base">
            {t.description}
          </p>
        </div>

        {/* Search + Filter */}
        <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
          {/* Search */}
          <div className="relative min-w-0 sm:w-[380px]">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-xl text-slate-500">
              ⌕
            </span>

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={t.search}
              className="
                h-12
                w-full
                rounded-xl
                border
                border-slate-200
                bg-white
                pl-12
                pr-4
                text-sm
                text-slate-800
                outline-none
                transition
                placeholder:text-slate-400
                focus:border-emerald-500
                focus:ring-2
                focus:ring-emerald-100
                dark:border-slate-700
                dark:bg-slate-900
                dark:text-white
                dark:placeholder:text-slate-500
                dark:focus:ring-emerald-950
              "
            />
          </div>

          {/* Filter Button */}
          <button
            type="button"
            onClick={() => {
              document.getElementById("report-filters")?.scrollIntoView({
                behavior: "smooth",
                block: "center",
              });
            }}
            className="
              flex
              h-12
              items-center
              justify-center
              gap-2
              rounded-xl
              border
              border-slate-200
              bg-white
              px-5
              text-sm
              font-semibold
              text-slate-700
              shadow-sm
              transition
              hover:border-emerald-300
              hover:bg-emerald-50
              dark:border-slate-700
              dark:bg-slate-900
              dark:text-slate-200
              dark:hover:border-emerald-700
              dark:hover:bg-emerald-950/30
            "
          >
            <span className="text-lg">▽</span>
            {t.filters}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ReportsHeader;
