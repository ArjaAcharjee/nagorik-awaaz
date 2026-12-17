import { useState } from "react";
import { CircleHelp, Mail, ChevronRight, Headphones, X } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

function HelpSupport() {
  const [showContact, setShowContact] = useState(false);
  const { language } = useLanguage();

  const translations = {
    english: {
      title: "Need Help?",
      description:
        "If you're facing any issues, visit our Help Center or contact our support team.",
      helpCenter: "Help Center",
      contactSupport: "Contact Support",
      supportDescription:
        "Our support team can help you with account, reports and application-related issues.",
      emailSupport: "Email Support",
      close: "Close support panel",
    },

    bengali: {
      title: "সাহায্য দরকার?",
      description:
        "কোনো সমস্যার সম্মুখীন হলে আমাদের Help Center দেখুন অথবা Support Team-এর সঙ্গে যোগাযোগ করুন।",
      helpCenter: "হেল্প সেন্টার",
      contactSupport: "সাপোর্টে যোগাযোগ",
      supportDescription:
        "আমাদের সাপোর্ট টিম অ্যাকাউন্ট, রিপোর্ট এবং অ্যাপ্লিকেশন সংক্রান্ত সমস্যায় আপনাকে সাহায্য করতে পারবে।",
      emailSupport: "ইমেইল সাপোর্ট",
      close: "সাপোর্ট প্যানেল বন্ধ করুন",
    },

    hindi: {
      title: "मदद चाहिए?",
      description:
        "यदि आपको कोई समस्या हो रही है, तो हमारे Help Center पर जाएँ या हमारी Support Team से संपर्क करें।",
      helpCenter: "हेल्प सेंटर",
      contactSupport: "सपोर्ट से संपर्क करें",
      supportDescription:
        "हमारी सपोर्ट टीम अकाउंट, रिपोर्ट और एप्लिकेशन से संबंधित समस्याओं में आपकी मदद कर सकती है।",
      emailSupport: "ईमेल सपोर्ट",
      close: "सपोर्ट पैनल बंद करें",
    },
  };

  const currentLanguage = translations[language] || translations.english;

  const openHelpCenter = () => {
    setShowContact(true);
  };

  return (
    <div className="scroll-mt-6 overflow-hidden rounded-2xl border border-blue-100 bg-blue-50 shadow-sm dark:border-blue-950 dark:bg-blue-950/30">
      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
        {/* Icon */}
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
          <CircleHelp size={23} />
        </div>

        {/* Text */}
        <div className="min-w-0 flex-1">
          <h2 className="font-bold text-slate-800 dark:text-white">
            {currentLanguage.title}
          </h2>

          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            {currentLanguage.description}
          </p>
        </div>

        {/* Buttons */}
        <div className="flex shrink-0 flex-wrap gap-2">
          <button
            type="button"
            onClick={openHelpCenter}
            className="inline-flex items-center gap-1 rounded-lg border border-blue-500 bg-white px-3 py-2 text-xs font-semibold text-blue-600 transition hover:bg-blue-100 dark:bg-slate-900 dark:hover:bg-slate-800"
          >
            {currentLanguage.helpCenter}
            <ChevronRight size={14} />
          </button>

          <button
            type="button"
            onClick={() => setShowContact(true)}
            className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
          >
            {currentLanguage.contactSupport}
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {/* Help / Contact Panel */}
      {showContact && (
        <div className="border-t border-blue-200 bg-white/70 p-5 dark:border-blue-900 dark:bg-slate-900/50">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Headphones
                size={19}
                className="text-blue-600 dark:text-blue-400"
              />

              <h3 className="font-semibold text-slate-800 dark:text-white">
                {currentLanguage.contactSupport}
              </h3>
            </div>

            <button
              type="button"
              onClick={() => setShowContact(false)}
              className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label={currentLanguage.close}
            >
              <X size={18} />
            </button>
          </div>

          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            {currentLanguage.supportDescription}
          </p>

          <a
            href="mailto:support@nagorikawaaz.com"
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <Mail size={16} />
            {currentLanguage.emailSupport}
          </a>
        </div>
      )}
    </div>
  );
}

export default HelpSupport;
