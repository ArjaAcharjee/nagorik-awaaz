import { useState } from "react";
import { useLanguage } from "../../context/LanguageContext";

function DataStorage() {
  const { language } = useLanguage();

  const translations = {
    english: {
      title: "Data & Storage",
      subtitle: "Manage your application data and storage.",
      autoSave: "Auto Save",
      autoSaveDescription: "Automatically save your preferences",
      localCache: "Local Cache",
      localCacheDescription: "Keep frequently used data available locally",
      download: "Download My Data",
      clear: "Clear Local Data",
      downloaded: "Your data has been downloaded.",
      cleared: "Local application data has been cleared.",
    },

    bengali: {
      title: "ডেটা ও স্টোরেজ",
      subtitle: "আপনার অ্যাপ্লিকেশনের ডেটা ও স্টোরেজ পরিচালনা করুন।",
      autoSave: "স্বয়ংক্রিয়ভাবে সংরক্ষণ",
      autoSaveDescription: "আপনার পছন্দের সেটিংস স্বয়ংক্রিয়ভাবে সংরক্ষণ করুন",
      localCache: "লোকাল ক্যাশ",
      localCacheDescription: "প্রায়শই ব্যবহৃত ডেটা স্থানীয়ভাবে সংরক্ষণ করুন",
      download: "আমার ডেটা ডাউনলোড করুন",
      clear: "স্থানীয় ডেটা মুছুন",
      downloaded: "আপনার ডেটা ডাউনলোড করা হয়েছে।",
      cleared: "অ্যাপ্লিকেশনের স্থানীয় ডেটা মুছে ফেলা হয়েছে।",
    },

    hindi: {
      title: "डेटा और स्टोरेज",
      subtitle: "अपने एप्लिकेशन डेटा और स्टोरेज को प्रबंधित करें।",
      autoSave: "ऑटो सेव",
      autoSaveDescription: "अपनी प्राथमिकताओं को स्वचालित रूप से सेव करें",
      localCache: "लोकल कैश",
      localCacheDescription:
        "अक्सर उपयोग किए जाने वाले डेटा को स्थानीय रूप से उपलब्ध रखें",
      download: "मेरा डेटा डाउनलोड करें",
      clear: "लोकल डेटा साफ़ करें",
      downloaded: "आपका डेटा डाउनलोड कर लिया गया है।",
      cleared: "एप्लिकेशन का स्थानीय डेटा साफ़ कर दिया गया है।",
    },
  };

  const t = translations[language] || translations.english;

  const [autoSave, setAutoSave] = useState(true);
  const [cacheEnabled, setCacheEnabled] = useState(true);
  const [message, setMessage] = useState("");

  const downloadData = () => {
    const data = {
      application: "Nagorik Awaaz",
      reports: [],
      settings: {
        autoSave,
        cacheEnabled,
      },
      exportedAt: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "nagorik-awaaz-data.json";
    link.click();

    URL.revokeObjectURL(url);

    setMessage(t.downloaded);
  };

  const clearCache = () => {
    localStorage.clear();
    setMessage(t.cleared);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center gap-3 border-b border-slate-100 px-6 py-5 dark:border-slate-800">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-lg dark:bg-emerald-950">
          💾
        </div>

        <div>
          <h2 className="font-bold text-slate-900 dark:text-white">
            {t.title}
          </h2>

          <p className="text-sm text-slate-500 dark:text-slate-400">
            {t.subtitle}
          </p>
        </div>
      </div>

      <div className="space-y-6 px-6 py-5">
        <Toggle
          title={t.autoSave}
          description={t.autoSaveDescription}
          enabled={autoSave}
          onToggle={() => setAutoSave(!autoSave)}
        />

        <Toggle
          title={t.localCache}
          description={t.localCacheDescription}
          enabled={cacheEnabled}
          onToggle={() => setCacheEnabled(!cacheEnabled)}
        />

        <div className="border-t border-slate-100 dark:border-slate-800" />

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={downloadData}
            className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            {t.download}
          </button>

          <button
            type="button"
            onClick={clearCache}
            className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {t.clear}
          </button>
        </div>

        {message && (
          <p className="text-sm font-medium text-emerald-600">{message}</p>
        )}
      </div>
    </div>
  );
}

function Toggle({ title, description, enabled, onToggle }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="font-semibold text-slate-800 dark:text-slate-200">
          {title}
        </p>

        <p className="text-sm text-slate-500 dark:text-slate-400">
          {description}
        </p>
      </div>

      <button
        type="button"
        onClick={onToggle}
        className={`relative h-6 w-11 shrink-0 rounded-full ${
          enabled ? "bg-emerald-600" : "bg-slate-300 dark:bg-slate-700"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow ${
            enabled ? "right-1" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}

export default DataStorage;
