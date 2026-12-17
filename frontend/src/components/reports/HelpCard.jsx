import { useLanguage } from "../../context/LanguageContext";

function HelpCard() {
  const { language } = useLanguage();

  const translations = {
    english: {
      title: "Need Help?",
      description:
        "Having an issue with this report? Our support team is here to help.",
      contactSupport: "Contact Support",
      reportProblem: "Report a Problem",
      alert: "You can contact support if you need help with this report.",
    },
    bengali: {
      title: "সাহায্য প্রয়োজন?",
      description:
        "এই রিপোর্ট নিয়ে কোনো সমস্যা হচ্ছে? আমাদের সাপোর্ট টিম আপনাকে সাহায্য করতে প্রস্তুত।",
      contactSupport: "সাপোর্টে যোগাযোগ করুন",
      reportProblem: "সমস্যা জানান",
      alert:
        "এই রিপোর্ট সম্পর্কে সাহায্যের প্রয়োজন হলে সাপোর্ট টিমের সঙ্গে যোগাযোগ করুন।",
    },
    hindi: {
      title: "सहायता चाहिए?",
      description:
        "इस रिपोर्ट में कोई समस्या है? हमारी सपोर्ट टीम आपकी मदद के लिए तैयार है।",
      contactSupport: "सपोर्ट से संपर्क करें",
      reportProblem: "समस्या की रिपोर्ट करें",
      alert:
        "इस रिपोर्ट के लिए सहायता चाहिए तो आप सपोर्ट टीम से संपर्क कर सकते हैं।",
    },
  };

  const t = translations[language] || translations.english;

  const handleContactSupport = () => {
    window.location.href = "mailto:support@nagorikawaaz.com";
  };

  const handleReportIssue = () => {
    alert(t.alert);
  };

  return (
    <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-5 shadow-sm dark:border-emerald-900/40 dark:bg-emerald-950/20">
      {/* Icon + Heading */}
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-xl dark:bg-emerald-950/60">
          💬
        </div>

        <div>
          <h2 className="font-bold text-slate-900 dark:text-white">
            {t.title}
          </h2>

          <p className="mt-1 text-sm leading-5 text-slate-600 dark:text-slate-400">
            {t.description}
          </p>
        </div>
      </div>

      {/* Buttons */}
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <button
          type="button"
          onClick={handleContactSupport}
          className="
            flex
            h-10
            flex-1
            items-center
            justify-center
            gap-2
            rounded-xl
            bg-emerald-600
            px-4
            text-sm
            font-semibold
            text-white
            transition
            hover:bg-emerald-700
            active:scale-[0.98]
          "
        >
          ✉️ {t.contactSupport}
        </button>

        <button
          type="button"
          onClick={handleReportIssue}
          className="
            flex
            h-10
            flex-1
            items-center
            justify-center
            gap-2
            rounded-xl
            border
            border-emerald-200
            bg-white
            px-4
            text-sm
            font-semibold
            text-emerald-700
            transition
            hover:bg-emerald-100
            active:scale-[0.98]
            dark:border-emerald-800
            dark:bg-slate-900
            dark:text-emerald-400
            dark:hover:bg-emerald-950/40
          "
        >
          ❓ {t.reportProblem}
        </button>
      </div>
    </div>
  );
}

export default HelpCard;
