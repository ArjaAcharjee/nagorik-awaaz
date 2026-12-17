import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Settings,
  MessageCircle,
  Plus,
  Heart,
  Clock,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

function RecentActivity() {
  const { language } = useLanguage();

  const translations = {
    english: {
      title: "Recent Activity",
      showLess: "Show Less ↑",
      viewAll: "View All →",
      loading: "Loading activities...",
      loginRequired: "Please login to view activities.",
      loadFailed: "Failed to load activities.",
      unableToLoad: "Unable to load activities.",
      empty: "No recent activities yet.",
    },
    bengali: {
      title: "সাম্প্রতিক কার্যকলাপ",
      showLess: "কম দেখুন ↑",
      viewAll: "সব দেখুন →",
      loading: "কার্যকলাপ লোড হচ্ছে...",
      loginRequired: "কার্যকলাপ দেখতে লগইন করুন।",
      loadFailed: "কার্যকলাপ লোড করা যায়নি।",
      unableToLoad: "কার্যকলাপ লোড করা সম্ভব হয়নি।",
      empty: "এখনও কোনো সাম্প্রতিক কার্যকলাপ নেই।",
    },
    hindi: {
      title: "हाल की गतिविधियाँ",
      showLess: "कम दिखाएँ ↑",
      viewAll: "सभी देखें →",
      loading: "गतिविधियाँ लोड हो रही हैं...",
      loginRequired: "गतिविधियाँ देखने के लिए लॉगिन करें।",
      loadFailed: "गतिविधियाँ लोड नहीं हो सकीं।",
      unableToLoad: "गतिविधियाँ लोड नहीं की जा सकीं।",
      empty: "अभी तक कोई हाल की गतिविधि नहीं है।",
    },
  };

  const t = translations[language] || translations.english;

  const [showAll, setShowAll] = useState(false);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch activities from backend
  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          throw new Error(t.loginRequired);
        }

        const response = await fetch(
          "http://localhost:5000/api/activities/recent",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || t.loadFailed);
        }

        setActivities(data.activities || []);
      } catch (error) {
        console.error("Recent Activity Error:", error);
        setError(error.message || t.unableToLoad);
      } finally {
        setLoading(false);
      }
    };

    fetchActivities();
  }, []);

  // Activity icon and color
  const getActivityStyle = (type) => {
    switch (type) {
      case "report_resolved":
        return {
          icon: CheckCircle2,
          color:
            "text-emerald-600 bg-emerald-100 dark:bg-emerald-950 dark:text-emerald-300",
        };

      case "report_in_progress":
        return {
          icon: Settings,
          color:
            "text-blue-600 bg-blue-100 dark:bg-blue-950 dark:text-blue-300",
        };

      case "comment":
        return {
          icon: MessageCircle,
          color:
            "text-violet-600 bg-violet-100 dark:bg-violet-950 dark:text-violet-300",
        };

      case "joined":
        return {
          icon: Heart,
          color:
            "text-rose-600 bg-rose-100 dark:bg-rose-950 dark:text-rose-300",
        };

      default:
        return {
          icon: Plus,
          color:
            "text-cyan-600 bg-cyan-100 dark:bg-cyan-950 dark:text-cyan-300",
        };
    }
  };

  // Format date and time
  const formatTime = (date) => {
    const locale =
      language === "bengali"
        ? "bn-IN"
        : language === "hindi"
          ? "hi-IN"
          : "en-IN";

    return new Date(date).toLocaleString(locale, {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const visibleActivities = showAll ? activities : activities.slice(0, 5);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <Clock size={23} className="text-emerald-600 dark:text-emerald-400" />

          <h2 className="font-bold text-slate-900 dark:text-white">
            {t.title}
          </h2>
        </div>

        {activities.length > 5 && !loading && (
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="text-sm font-semibold text-emerald-600 transition hover:text-emerald-700 dark:text-emerald-400"
          >
            {showAll ? t.showLess : t.viewAll}
          </button>
        )}
      </div>

      {/* Activity List */}
      <div className="divide-y divide-slate-100 dark:divide-slate-800">
        {loading ? (
          <p className="px-6 py-8 text-center text-sm text-slate-500">
            {t.loading}
          </p>
        ) : error ? (
          <p className="px-6 py-8 text-center text-sm text-red-500">{error}</p>
        ) : activities.length === 0 ? (
          <p className="px-6 py-8 text-center text-sm text-slate-500">
            {t.empty}
          </p>
        ) : (
          visibleActivities.map((activity) => {
            const style = getActivityStyle(activity.activity_type);

            return (
              <ActivityRow
                key={activity.id}
                icon={style.icon}
                text={activity.activity_message}
                time={formatTime(activity.created_at)}
                color={style.color}
              />
            );
          })
        )}
      </div>
    </div>
  );
}

// Individual Activity Row
function ActivityRow({ icon: Icon, text, time, color }) {
  return (
    <div className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-center gap-3">
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${color}`}
        >
          <Icon size={17} strokeWidth={2.2} />
        </span>

        <p className="text-sm text-slate-700 dark:text-slate-300">{text}</p>
      </div>

      <span className="shrink-0 text-xs text-slate-400">{time}</span>
    </div>
  );
}

export default RecentActivity;
