import { useEffect, useState } from "react";
import { Languages, Globe2, CalendarDays, Clock3 } from "lucide-react";

import { useLanguage } from "../../context/LanguageContext.jsx";

const API_URL = "http://localhost:5000/api/preferences";

const translations = {
  english: {
    title: "Language & Region",
    subtitle: "Set your preferred language and region.",
    loading: "Loading settings...",
    language: "Language",
    languageDesc: "Choose your preferred language",
    timeZone: "Time Zone",
    timeZoneDesc: "Choose your local time zone",
    dateFormat: "Date Format",
    dateFormatDesc: "Choose how dates are displayed",
    saving: "Saving changes...",
    saved: "Settings updated successfully.",
    loginLoad: "Please login to load your settings.",
    loadError: "Unable to load Language & Region settings.",
    loginSave: "Please login to update your settings.",
    saveError: "Unable to save settings.",
    somethingWrong: "Something went wrong.",
    ist: "(GMT+5:30) India Standard Time",
    utc: "(GMT+0:00) Coordinated Universal Time",
    bst: "(GMT+1:00) British Summer Time",
    date1: "DD MMM YYYY (22 Aug 2026)",
    date2: "MM DD YYYY (08 22 2026)",
    date3: "YYYY MM DD (2026 08 22)",
  },

  bengali: {
    title: "ভাষা ও অঞ্চল",
    subtitle: "আপনার পছন্দের ভাষা এবং অঞ্চল নির্ধারণ করুন।",
    loading: "সেটিংস লোড হচ্ছে...",
    language: "ভাষা",
    languageDesc: "আপনার পছন্দের ভাষা নির্বাচন করুন",
    timeZone: "টাইম জোন",
    timeZoneDesc: "আপনার স্থানীয় টাইম জোন নির্বাচন করুন",
    dateFormat: "তারিখের ফরম্যাট",
    dateFormatDesc: "তারিখ কীভাবে দেখানো হবে তা নির্বাচন করুন",
    saving: "পরিবর্তন সংরক্ষণ হচ্ছে...",
    saved: "সেটিংস সফলভাবে আপডেট হয়েছে।",
    loginLoad: "সেটিংস লোড করতে অনুগ্রহ করে লগইন করুন।",
    loadError: "ভাষা ও অঞ্চলের সেটিংস লোড করা যায়নি।",
    loginSave: "সেটিংস আপডেট করতে অনুগ্রহ করে লগইন করুন।",
    saveError: "সেটিংস সংরক্ষণ করা যায়নি।",
    somethingWrong: "কিছু একটা সমস্যা হয়েছে।",
    ist: "(GMT+5:30) ভারতীয় মান সময়",
    utc: "(GMT+0:00) সমন্বিত বিশ্ব সময়",
    bst: "(GMT+1:00) ব্রিটিশ সামার টাইম",
    date1: "DD MMM YYYY (22 Aug 2026)",
    date2: "MM DD YYYY (08 22 2026)",
    date3: "YYYY MM DD (2026 08 22)",
  },

  hindi: {
    title: "भाषा और क्षेत्र",
    subtitle: "अपनी पसंदीदा भाषा और क्षेत्र सेट करें।",
    loading: "सेटिंग्स लोड हो रही हैं...",
    language: "भाषा",
    languageDesc: "अपनी पसंदीदा भाषा चुनें",
    timeZone: "समय क्षेत्र",
    timeZoneDesc: "अपना स्थानीय समय क्षेत्र चुनें",
    dateFormat: "दिनांक प्रारूप",
    dateFormatDesc: "तारीख कैसे दिखाई जाएगी, चुनें",
    saving: "बदलाव सेव हो रहे हैं...",
    saved: "सेटिंग्स सफलतापूर्वक अपडेट हो गई हैं।",
    loginLoad: "अपनी सेटिंग्स लोड करने के लिए कृपया लॉगिन करें।",
    loadError: "भाषा और क्षेत्र की सेटिंग्स लोड नहीं हो सकीं।",
    loginSave: "अपनी सेटिंग्स अपडेट करने के लिए कृपया लॉगिन करें।",
    saveError: "सेटिंग्स सेव नहीं हो सकीं।",
    somethingWrong: "कुछ गलत हो गया।",
    ist: "(GMT+5:30) भारतीय मानक समय",
    utc: "(GMT+0:00) समन्वित सार्वभौमिक समय",
    bst: "(GMT+1:00) ब्रिटिश समर टाइम",
    date1: "DD MMM YYYY (22 Aug 2026)",
    date2: "MM DD YYYY (08 22 2026)",
    date3: "YYYY MM DD (2026 08 22)",
  },
};

function LanguageRegion() {
  const { language: appLanguage, setLanguage: setAppLanguage } = useLanguage();

  const currentLanguage = translations[appLanguage] || translations.english;

  const [language, setLanguage] = useState(appLanguage || "english");
  const [timeZone, setTimeZone] = useState("IST");
  const [dateFormat, setDateFormat] = useState("DD MMM YYYY");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // LOAD SETTINGS FROM DATABASE
  useEffect(() => {
    const loadPreferences = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          throw new Error("loginLoad");
        }

        const response = await fetch(API_URL, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error("loadError");
        }

        const preferences = result.preferences || {};
        const savedLanguage = preferences.language || "english";

        setLanguage(savedLanguage);
        setAppLanguage(savedLanguage);

        setTimeZone(preferences.timeZone || "IST");
        setDateFormat(preferences.dateFormat || "DD MMM YYYY");
      } catch (err) {
        setError(
          translations[appLanguage]?.[err.message] ||
            translations.english[err.message] ||
            currentLanguage.loadError,
        );
      } finally {
        setLoading(false);
      }
    };

    loadPreferences();
  }, [setAppLanguage]);

  // SAVE SETTINGS TO DATABASE
  const handleSave = async (field, value) => {
    setSaving(true);
    setMessage("");
    setError("");

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("loginSave");
      }

      const response = await fetch(API_URL, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          [field]: value,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error("saveError");
      }

      if (field === "language") {
        setLanguage(value);
        setAppLanguage(value);
      }

      if (field === "timeZone") {
        setTimeZone(value);
      }

      if (field === "dateFormat") {
        setDateFormat(value);
      }

      setMessage("saved");
    } catch (err) {
      setError(
        translations[appLanguage]?.[err.message] ||
          translations.english[err.message] ||
          currentLanguage.somethingWrong,
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      {/* HEADER */}
      <div className="flex items-center gap-3 border-b border-slate-100 px-6 py-5 dark:border-slate-800">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
          <Globe2 size={20} strokeWidth={1.8} />
        </div>

        <div>
          <h2 className="font-bold text-slate-900 dark:text-white">
            {currentLanguage.title}
          </h2>

          <p className="text-sm text-slate-500 dark:text-slate-400">
            {currentLanguage.subtitle}
          </p>
        </div>
      </div>

      {/* OPTIONS */}
      <div className="space-y-5 px-6 py-5">
        {loading ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {currentLanguage.loading}
          </p>
        ) : (
          <>
            {/* LANGUAGE */}
            <SettingSelect
              icon={Languages}
              label={currentLanguage.language}
              description={currentLanguage.languageDesc}
              value={language}
              onChange={(value) => handleSave("language", value)}
              disabled={saving}
              options={[
                { value: "english", label: "English" },
                { value: "bengali", label: "বাংলা" },
                { value: "hindi", label: "हिन्दी" },
              ]}
            />

            {/* TIME ZONE */}
            <SettingSelect
              icon={Clock3}
              label={currentLanguage.timeZone}
              description={currentLanguage.timeZoneDesc}
              value={timeZone}
              onChange={(value) => handleSave("timeZone", value)}
              disabled={saving}
              options={[
                {
                  value: "IST",
                  label: currentLanguage.ist,
                },
                {
                  value: "UTC",
                  label: currentLanguage.utc,
                },
                {
                  value: "BST",
                  label: currentLanguage.bst,
                },
              ]}
            />

            {/* DATE FORMAT */}
            <SettingSelect
              icon={CalendarDays}
              label={currentLanguage.dateFormat}
              description={currentLanguage.dateFormatDesc}
              value={dateFormat}
              onChange={(value) => handleSave("dateFormat", value)}
              disabled={saving}
              options={[
                {
                  value: "DD MMM YYYY",
                  label: currentLanguage.date1,
                },
                {
                  value: "MM DD YYYY",
                  label: currentLanguage.date2,
                },
                {
                  value: "YYYY MM DD",
                  label: currentLanguage.date3,
                },
              ]}
            />
          </>
        )}

        {/* SAVING */}
        {saving && (
          <p className="text-sm text-emerald-600 dark:text-emerald-400">
            {currentLanguage.saving}
          </p>
        )}

        {/* SUCCESS */}
        {message && (
          <p className="rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
            {currentLanguage[message] || message}
          </p>
        )}

        {/* ERROR */}
        {error && (
          <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600 dark:bg-red-950 dark:text-red-300">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}

// REUSABLE SELECT COMPONENT
function SettingSelect({
  icon: Icon,
  label,
  description,
  value,
  onChange,
  disabled,
  options,
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <div className="mt-1 text-slate-400 dark:text-slate-500">
          <Icon size={18} strokeWidth={1.8} />
        </div>

        <div>
          <p className="font-semibold text-slate-800 dark:text-slate-200">
            {label}
          </p>

          <p className="text-sm text-slate-500 dark:text-slate-400">
            {description}
          </p>
        </div>
      </div>

      <select
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        className="min-w-[250px] rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 outline-none transition focus:border-emerald-500 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default LanguageRegion;
