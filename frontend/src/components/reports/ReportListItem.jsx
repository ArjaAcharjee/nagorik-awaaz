import { useLanguage } from "../../context/LanguageContext";

function ReportListItem({ report, selected, onSelect }) {
  const { language } = useLanguage();

  const translations = {
    english: {
      Pending: "Pending",
      "In Progress": "In Progress",
      Resolved: "Resolved",
      Rejected: "Rejected",
    },
    bengali: {
      Pending: "অপেক্ষারত",
      "In Progress": "প্রক্রিয়াধীন",
      Resolved: "সমাধান হয়েছে",
      Rejected: "বাতিল",
    },
    hindi: {
      Pending: "लंबित",
      "In Progress": "प्रगति पर",
      Resolved: "हल हो गया",
      Rejected: "अस्वीकृत",
    },
  };

  const t = translations[language] || translations.english;

  const statusStyles = {
    Pending: {
      badge:
        "border-orange-200 bg-orange-50 text-orange-600 dark:border-orange-900/50 dark:bg-orange-950/30 dark:text-orange-400",
      icon: "◷",
      iconColor: "text-orange-500",
    },

    "In Progress": {
      badge:
        "border-blue-200 bg-blue-50 text-blue-600 dark:border-blue-900/50 dark:bg-blue-950/30 dark:text-blue-400",
      icon: "⚙",
      iconColor: "text-blue-600",
    },

    Resolved: {
      badge:
        "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-400",
      icon: "✓",
      iconColor: "text-emerald-600",
    },

    Rejected: {
      badge:
        "border-red-200 bg-red-50 text-red-600 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400",
      icon: "×",
      iconColor: "text-red-500",
    },
  };

  const status = statusStyles[report.status] || statusStyles.Pending;
  const translatedStatus = t[report.status] || report.status;

  return (
    <button
      type="button"
      onClick={() => onSelect(report)}
      className={`
        group
        flex
        w-full
        items-center
        gap-4
        rounded-xl
        border
        bg-white
        p-3
        text-left
        transition-all
        duration-200
        dark:bg-slate-900

        ${
          selected
            ? "border-emerald-400 bg-emerald-50/60 shadow-sm dark:border-emerald-700 dark:bg-emerald-950/20"
            : "border-slate-200 hover:border-emerald-300 hover:shadow-sm dark:border-slate-800 dark:hover:border-emerald-800"
        }
      `}
    >
      {/* Image */}
      <div className="h-[94px] w-[105px] shrink-0 overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
        <img
          src={report.image}
          alt={report.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="min-w-0 flex-1">
        <h3 className="truncate text-base font-bold text-slate-900 dark:text-white">
          {report.title}
        </h3>

        {/* Location */}
        <div className="mt-2 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <span className="text-base">📍</span>

          <span className="truncate">{report.location}</span>
        </div>

        {/* Date + ID */}
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-1">
            <span>▣</span>
            {report.date}
          </span>

          <span className="text-slate-300 dark:text-slate-700">|</span>

          <span>ID: #{report.id}</span>
        </div>
      </div>

      {/* Status */}
      <div className="hidden shrink-0 sm:block">
        <div
          className={`
            flex
            min-w-[120px]
            items-center
            justify-center
            gap-2
            rounded-xl
            border
            px-4
            py-2.5
            text-sm
            font-medium
            ${status.badge}
          `}
        >
          <span className={`text-base ${status.iconColor}`}>{status.icon}</span>

          <span>{translatedStatus}</span>
        </div>
      </div>

      {/* Arrow */}
      <div
        className={`
          hidden
          shrink-0
          text-3xl
          leading-none
          text-slate-400
          transition-transform
          duration-200
          group-hover:translate-x-1
          group-hover:text-emerald-600
          sm:block
        `}
      >
        ›
      </div>
    </button>
  );
}

export default ReportListItem;
