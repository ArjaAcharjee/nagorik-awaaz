import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import { useLanguage } from "../../context/LanguageContext";
import { Settings, Mail, Bell, MapPin, Palette } from "lucide-react";

function Preferences() {
  const { theme, toggleTheme } = useTheme();
  const { language } = useLanguage();

  const translations = {
    english: {
      preferences: "Preferences",
      emailNotifications: "Email Notifications",
      emailDescription: "Receive updates about your reports",
      pushNotifications: "Push Notifications",
      pushDescription: "Get instant notifications",
      locationServices: "Location Services",
      locationDescription: "Use my location for faster reporting",
      theme: "Theme",
      themeDescription: "Choose your preferred appearance",
      dark: "Dark",
      light: "Light",
      toggle: "Toggle",
    },
    bengali: {
      preferences: "পছন্দসমূহ",
      emailNotifications: "ইমেল বিজ্ঞপ্তি",
      emailDescription: "আপনার রিপোর্ট সম্পর্কে আপডেট পান",
      pushNotifications: "পুশ বিজ্ঞপ্তি",
      pushDescription: "তাৎক্ষণিক বিজ্ঞপ্তি পান",
      locationServices: "লোকেশন পরিষেবা",
      locationDescription: "দ্রুত রিপোর্ট করার জন্য আমার লোকেশন ব্যবহার করুন",
      theme: "থিম",
      themeDescription: "আপনার পছন্দের প্রদর্শনশৈলী বেছে নিন",
      dark: "ডার্ক",
      light: "লাইট",
      toggle: "টগল করুন",
    },
    hindi: {
      preferences: "प्राथमिकताएँ",
      emailNotifications: "ईमेल सूचनाएँ",
      emailDescription: "अपनी रिपोर्ट के बारे में अपडेट प्राप्त करें",
      pushNotifications: "पुश सूचनाएँ",
      pushDescription: "तुरंत सूचनाएँ प्राप्त करें",
      locationServices: "लोकेशन सेवाएँ",
      locationDescription:
        "तेज़ी से रिपोर्ट करने के लिए मेरी लोकेशन का उपयोग करें",
      theme: "थीम",
      themeDescription: "अपनी पसंद का स्वरूप चुनें",
      dark: "डार्क",
      light: "लाइट",
      toggle: "टॉगल करें",
    },
  };

  const t = translations[language] || translations.english;

  const [preferences, setPreferences] = useState({
    email: true,
    push: true,
    location: true,
  });

  const togglePreference = (key) => {
    setPreferences((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-slate-100 px-6 py-5 dark:border-slate-800">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
          <Settings size={20} />
        </div>

        <h2 className="font-bold text-slate-900 dark:text-white">
          {t.preferences}
        </h2>
      </div>

      {/* Preference Options */}
      <div className="divide-y divide-slate-100 dark:divide-slate-800">
        <PreferenceRow
          icon={Mail}
          title={t.emailNotifications}
          description={t.emailDescription}
          enabled={preferences.email}
          onToggle={() => togglePreference("email")}
          toggleLabel={t.toggle}
        />

        <PreferenceRow
          icon={Bell}
          title={t.pushNotifications}
          description={t.pushDescription}
          enabled={preferences.push}
          onToggle={() => togglePreference("push")}
          toggleLabel={t.toggle}
        />

        <PreferenceRow
          icon={MapPin}
          title={t.locationServices}
          description={t.locationDescription}
          enabled={preferences.location}
          onToggle={() => togglePreference("location")}
          toggleLabel={t.toggle}
        />

        {/* Theme */}
        <div className="flex items-center justify-between gap-4 px-6 py-5">
          <div className="flex items-center gap-4">
            <span className="text-slate-500 dark:text-slate-400">
              <Palette size={21} strokeWidth={1.8} />
            </span>

            <div>
              <p className="font-medium text-slate-800 dark:text-slate-200">
                {t.theme}
              </p>

              <p className="text-sm text-slate-500 dark:text-slate-400">
                {t.themeDescription}
              </p>
            </div>
          </div>

          {/* Theme Button */}
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {theme === "dark" ? t.dark : t.light}
          </button>
        </div>
      </div>
    </div>
  );
}

/* Preference Row */
function PreferenceRow({
  icon: Icon,
  title,
  description,
  enabled,
  onToggle,
  toggleLabel,
}) {
  return (
    <div className="flex items-center justify-between gap-4 px-6 py-4">
      <div className="flex items-center gap-4">
        <span className="text-slate-500 dark:text-slate-400">
          <Icon size={21} strokeWidth={1.8} />
        </span>

        <div>
          <p className="font-medium text-slate-800 dark:text-slate-200">
            {title}
          </p>

          <p className="text-sm text-slate-500 dark:text-slate-400">
            {description}
          </p>
        </div>
      </div>

      {/* Toggle */}
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={enabled}
        aria-label={`${toggleLabel} ${title}`}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          enabled ? "bg-emerald-600" : "bg-slate-300 dark:bg-slate-700"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition ${
            enabled ? "right-1" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}

export default Preferences;
