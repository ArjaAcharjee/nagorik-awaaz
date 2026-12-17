import { FileText, Clock, Settings, CheckCircle2 } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

function ProfileStats() {
  const { language } = useLanguage();

  const translations = {
    english: {
      totalReports: "Total Reports",
      pending: "Pending",
      inProgress: "In Progress",
      resolved: "Resolved",
    },
    bengali: {
      totalReports: "মোট রিপোর্ট",
      pending: "অপেক্ষমাণ",
      inProgress: "চলমান",
      resolved: "সমাধান হয়েছে",
    },
    hindi: {
      totalReports: "कुल रिपोर्ट",
      pending: "लंबित",
      inProgress: "प्रगति पर",
      resolved: "हल हो गया",
    },
  };

  const t = translations[language] || translations.english;

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 xl:grid-cols-2 2xl:grid-cols-4">
      <StatBox
        icon={FileText}
        number="5"
        label={t.totalReports}
        iconColor="text-blue-600 dark:text-blue-400"
        iconBg="bg-blue-100 dark:bg-blue-950"
      />

      <StatBox
        icon={Clock}
        number="2"
        label={t.pending}
        iconColor="text-amber-600 dark:text-amber-400"
        iconBg="bg-amber-100 dark:bg-amber-950"
      />

      <StatBox
        icon={Settings}
        number="1"
        label={t.inProgress}
        iconColor="text-indigo-600 dark:text-indigo-400"
        iconBg="bg-indigo-100 dark:bg-indigo-950"
      />

      <StatBox
        icon={CheckCircle2}
        number="1"
        label={t.resolved}
        iconColor="text-emerald-600 dark:text-emerald-400"
        iconBg="bg-emerald-100 dark:bg-emerald-950"
      />
    </div>
  );
}

/* Individual Stat Card */
function StatBox({ icon: Icon, number, label, iconColor, iconBg }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center gap-3">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconBg} ${iconColor}`}
        >
          <Icon size={21} strokeWidth={1.8} />
        </div>

        <div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">
            {number}
          </p>

          <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
        </div>
      </div>
    </div>
  );
}

export default ProfileStats;
