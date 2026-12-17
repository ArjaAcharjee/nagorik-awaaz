import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext";

function DuplicateIssues({ duplicates = [] }) {
  const { language } = useLanguage();

  const translations = {
    english: {
      title: "Possible Duplicate Issues",
      description: "AI found reports that may describe the same issue.",
      viewAll: "View All",
      noSimilar: "No similar reports found",
      noSimilarDescription:
        "Your issue does not appear to match an existing report.",
      similarity: "similarity",
      unknown: "Unknown",
      statuses: {
        Pending: "Pending",
        "In Progress": "In Progress",
        Resolved: "Resolved",
        Rejected: "Rejected",
      },
    },

    bengali: {
      title: "সম্ভাব্য একই ধরনের অভিযোগ",
      description: "AI একই সমস্যার বর্ণনা থাকতে পারে এমন অভিযোগ খুঁজে পেয়েছে।",
      viewAll: "সব দেখুন",
      noSimilar: "একই ধরনের কোনো অভিযোগ পাওয়া যায়নি",
      noSimilarDescription:
        "আপনার সমস্যাটি বিদ্যমান কোনো অভিযোগের সঙ্গে মিলে যাচ্ছে না।",
      similarity: "মিল",
      unknown: "অজানা",
      statuses: {
        Pending: "অপেক্ষমাণ",
        "In Progress": "কাজ চলছে",
        Resolved: "সমাধান হয়েছে",
        Rejected: "বাতিল",
      },
    },

    hindi: {
      title: "संभावित समान शिकायतें",
      description:
        "AI ने ऐसी रिपोर्टें खोजी हैं जो उसी समस्या का वर्णन कर सकती हैं।",
      viewAll: "सभी देखें",
      noSimilar: "कोई समान रिपोर्ट नहीं मिली",
      noSimilarDescription:
        "आपकी समस्या किसी मौजूदा रिपोर्ट से मेल खाती नहीं दिखती।",
      similarity: "समानता",
      unknown: "अज्ञात",
      statuses: {
        Pending: "लंबित",
        "In Progress": "कार्य प्रगति पर",
        Resolved: "हल हो गया",
        Rejected: "अस्वीकृत",
      },
    },
  };

  const t = translations[language] || translations.english;

  const statusColors = {
    Pending:
      "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",

    "In Progress":
      "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",

    Resolved:
      "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",

    Rejected: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xl">🔍</span>

            <h3 className="font-semibold text-slate-900 dark:text-white">
              {t.title}
            </h3>
          </div>

          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {t.description}
          </p>
        </div>

        <Link
          to="/reports"
          className="flex shrink-0 items-center gap-1 text-sm font-medium text-emerald-600 hover:text-emerald-700 dark:text-emerald-400"
        >
          {t.viewAll}

          <svg
            className="h-4 w-4"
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
        </Link>
      </div>

      {/* No duplicates */}
      {duplicates.length === 0 && (
        <div className="rounded-xl bg-emerald-50 p-5 text-center dark:bg-emerald-900/20">
          <div className="text-3xl">✅</div>

          <p className="mt-2 font-medium text-emerald-800 dark:text-emerald-300">
            {t.noSimilar}
          </p>

          <p className="mt-1 text-xs text-emerald-700/70 dark:text-emerald-400/70">
            {t.noSimilarDescription}
          </p>
        </div>
      )}

      {/* Duplicate list */}
      {duplicates.length > 0 && (
        <div className="space-y-3">
          {duplicates.map((duplicate, index) => (
            <Link
              key={duplicate.id || index}
              to={`/reports/${duplicate.id}`}
              className="
                flex
                items-center
                gap-4
                rounded-xl
                bg-slate-50
                p-3
                transition
                hover:bg-slate-100
                dark:bg-slate-700/50
                dark:hover:bg-slate-700
              "
            >
              {/* Icon */}
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-slate-200 text-2xl dark:bg-slate-600">
                {duplicate.icon || "📋"}
              </div>

              {/* Details */}
              <div className="min-w-0 flex-1">
                <h4 className="truncate font-medium text-slate-900 dark:text-white">
                  {duplicate.title}
                </h4>

                <p className="truncate text-sm text-slate-600 dark:text-slate-400">
                  {duplicate.location}
                </p>

                {duplicate.similarity && (
                  <p className="mt-1 text-xs font-medium text-purple-600 dark:text-purple-400">
                    {duplicate.similarity}% {t.similarity}
                  </p>
                )}
              </div>

              {/* Status + Time */}
              <div className="shrink-0 text-right">
                <span
                  className={`
                    inline-flex
                    rounded-full
                    px-2
                    py-1
                    text-xs
                    font-medium
                    ${
                      statusColors[duplicate.status] ||
                      "bg-slate-100 text-slate-600 dark:bg-slate-600 dark:text-slate-300"
                    }
                  `}
                >
                  {t.statuses[duplicate.status] ||
                    duplicate.status ||
                    t.unknown}
                </span>

                {duplicate.time && (
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {duplicate.time}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default DuplicateIssues;
