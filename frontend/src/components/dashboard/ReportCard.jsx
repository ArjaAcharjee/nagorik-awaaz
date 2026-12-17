import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext.jsx";

function ReportCard({ report }) {
  const { language } = useLanguage();

  const statusColors = {
    Pending:
      "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
    "In Progress":
      "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    Resolved:
      "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  };

  const statusTranslations = {
    english: {
      Pending: "Pending",
      "In Progress": "In Progress",
      Resolved: "Resolved",
    },
    bengali: {
      Pending: "বিচারাধীন",
      "In Progress": "কাজ চলছে",
      Resolved: "সমাধান হয়েছে",
    },
    hindi: {
      Pending: "लंबित",
      "In Progress": "कार्य जारी",
      Resolved: "हल हो गया",
    },
  };

  const statusText =
    statusTranslations[language]?.[report.status] || report.status;

  return (
    <Link to={`/reports/${report.id}`} className="block">
      <div className="flex items-center gap-4 p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:shadow-md transition-all cursor-pointer">
        {/* Thumbnail */}
        <div className="w-16 h-16 bg-slate-100 dark:bg-slate-700 rounded-lg flex-shrink-0 flex items-center justify-center text-3xl">
          {report.icon}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-slate-900 dark:text-white truncate mb-1">
            {report.title}
          </h4>
          <p className="text-sm text-slate-600 dark:text-slate-400 truncate mb-2">
            {report.location}
          </p>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 dark:text-slate-500">
              {report.time}
            </span>
            <span
              className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[report.status]}`}
            >
              {statusText}
            </span>
          </div>
        </div>

        {/* Arrow */}
        <svg
          className="w-5 h-5 text-slate-400 flex-shrink-0"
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
      </div>
    </Link>
  );
}

export default ReportCard;
