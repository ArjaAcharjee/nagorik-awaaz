import { useLanguage } from "../../context/LanguageContext";

function ReportFilters({ activeFilter, setActiveFilter, counts }) {
  const { language } = useLanguage();

  const translations = {
    english: {
      all: "All",
      pending: "Pending",
      inProgress: "In Progress",
      resolved: "Resolved",
      rejected: "Rejected",
    },
    bengali: {
      all: "সব",
      pending: "অপেক্ষারত",
      inProgress: "প্রক্রিয়াধীন",
      resolved: "সমাধান হয়েছে",
      rejected: "বাতিল",
    },
    hindi: {
      all: "सभी",
      pending: "लंबित",
      inProgress: "प्रगति पर",
      resolved: "हल हो गया",
      rejected: "अस्वीकृत",
    },
  };

  const t = translations[language] || translations.english;

  const filters = [
    {
      id: "all",
      label: t.all,
      count: counts.all,
      icon: "●",
      color: "emerald",
    },
    {
      id: "pending",
      label: t.pending,
      count: counts.pending,
      icon: "◷",
      color: "orange",
    },
    {
      id: "in-progress",
      label: t.inProgress,
      count: counts["in-progress"],
      icon: "⚙",
      color: "blue",
    },
    {
      id: "resolved",
      label: t.resolved,
      count: counts.resolved,
      icon: "✓",
      color: "green",
    },
    {
      id: "rejected",
      label: t.rejected,
      count: counts.rejected,
      icon: "×",
      color: "red",
    },
  ];

  const getColorClasses = (filter, isActive) => {
    if (isActive) {
      return "border-emerald-600 bg-emerald-600 text-white shadow-sm";
    }

    const colors = {
      emerald:
        "border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:bg-emerald-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-emerald-950/30",

      orange:
        "border-slate-200 bg-white text-slate-700 hover:border-orange-300 hover:bg-orange-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-orange-950/30",

      blue: "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-blue-950/30",

      green:
        "border-slate-200 bg-white text-slate-700 hover:border-green-300 hover:bg-green-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-green-950/30",

      red: "border-slate-200 bg-white text-slate-700 hover:border-red-300 hover:bg-red-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-red-950/30",
    };

    return colors[filter.color];
  };

  const getIconColor = (filter, isActive) => {
    if (isActive) {
      return "text-white";
    }

    const colors = {
      emerald: "text-emerald-600",
      orange: "text-orange-500",
      blue: "text-blue-600",
      green: "text-emerald-600",
      red: "text-red-500",
    };

    return colors[filter.color];
  };

  return (
    <div id="report-filters" className="mb-4 flex flex-wrap gap-2">
      {filters.map((filter) => {
        const isActive = activeFilter === filter.id;

        return (
          <button
            key={filter.id}
            type="button"
            onClick={() => setActiveFilter(filter.id)}
            className={`
              flex
              h-12
              items-center
              gap-2
              rounded-xl
              border
              px-4
              text-sm
              font-medium
              transition-all
              duration-200
              ${getColorClasses(filter, isActive)}
            `}
          >
            <span
              className={`
                text-base
                font-bold
                ${getIconColor(filter, isActive)}
              `}
            >
              {filter.icon}
            </span>

            <span>{filter.label}</span>

            <span
              className={
                isActive
                  ? "text-white/90"
                  : "text-slate-500 dark:text-slate-400"
              }
            >
              ({filter.count})
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default ReportFilters;
