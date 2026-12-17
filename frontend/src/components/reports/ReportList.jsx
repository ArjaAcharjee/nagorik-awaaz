import { useLanguage } from "../../context/LanguageContext";
import ReportListItem from "./ReportListItem";

function ReportList({ reports, selectedReport, onSelectReport }) {
  const { language } = useLanguage();

  const translations = {
    english: {
      noReports: "No reports found",
      emptyMessage: "Try another search or select a different status.",
      showing: "Showing",
      of: "of",
      reports: "reports",
    },
    bengali: {
      noReports: "কোনো রিপোর্ট পাওয়া যায়নি",
      emptyMessage: "অন্য কিছু লিখে খুঁজুন অথবা অন্য স্ট্যাটাস নির্বাচন করুন।",
      showing: "দেখানো হচ্ছে",
      of: "মোট",
      reports: "টি রিপোর্ট",
    },
    hindi: {
      noReports: "कोई रिपोर्ट नहीं मिली",
      emptyMessage: "कोई अन्य खोज करें या अलग स्थिति चुनें।",
      showing: "दिखाए जा रहे हैं",
      of: "कुल",
      reports: "रिपोर्ट",
    },
  };

  const t = translations[language] || translations.english;

  const handleSelect = (report) => {
    onSelectReport(report);
  };

  return (
    <div className="space-y-3">
      {reports.map((report) => (
        <ReportListItem
          key={report.id}
          report={report}
          selected={selectedReport?.id === report.id}
          onSelect={handleSelect}
        />
      ))}

      {reports.length === 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center dark:border-slate-800 dark:bg-slate-900">
          <div className="text-4xl">📋</div>

          <h3 className="mt-3 font-semibold text-slate-800 dark:text-white">
            {t.noReports}
          </h3>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {t.emptyMessage}
          </p>
        </div>
      )}

      {reports.length > 0 && (
        <div className="pt-3 text-sm text-slate-500 dark:text-slate-400">
          {t.showing} 1–{reports.length} {t.of} {reports.length} {t.reports}
        </div>
      )}
    </div>
  );
}

export default ReportList;
