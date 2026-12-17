import { useState, useEffect } from "react";
import { useTheme } from "../../context/ThemeContext";
import { useLanguage } from "../../context/LanguageContext";
import { Palette, Sun, Moon, Minimize2, Sparkles } from "lucide-react";

function Appearance() {
  const { theme, toggleTheme } = useTheme();
  const { language } = useLanguage();

  const translations = {
    english: {
      title: "Appearance",
      subtitle: "Customize how Nagorik Awaaz looks.",
      theme: "Theme",
      themeDescription: "Switch between light and dark mode",
      darkMode: "Dark Mode",
      lightMode: "Light Mode",
      compactMode: "Compact Mode",
      compactDescription: "Use smaller spacing in the Appearance settings",
      animations: "Animations",
      animationsDescription: "Enable interface animations and transitions",
    },

    bengali: {
      title: "অ্যাপিয়ারেন্স",
      subtitle: "নাগরিক আওয়াজের চেহারা নিজের পছন্দমতো সাজান।",
      theme: "থিম",
      themeDescription: "লাইট ও ডার্ক মোডের মধ্যে পরিবর্তন করুন",
      darkMode: "ডার্ক মোড",
      lightMode: "লাইট মোড",
      compactMode: "কমপ্যাক্ট মোড",
      compactDescription: "কম জায়গা ব্যবহার করে সেটিংস দেখুন",
      animations: "অ্যানিমেশন",
      animationsDescription: "ইন্টারফেসের অ্যানিমেশন ও ট্রানজিশন চালু করুন",
    },

    hindi: {
      title: "दिखावट",
      subtitle: "नागरिक आवाज़ की दिखावट को अपनी पसंद के अनुसार बदलें।",
      theme: "थीम",
      themeDescription: "लाइट और डार्क मोड के बीच स्विच करें",
      darkMode: "डार्क मोड",
      lightMode: "लाइट मोड",
      compactMode: "कॉम्पैक्ट मोड",
      compactDescription: "सेटिंग्स में कम जगह का उपयोग करें",
      animations: "एनिमेशन",
      animationsDescription: "इंटरफ़ेस एनिमेशन और ट्रांज़िशन चालू करें",
    },
  };

  const t = translations[language] || translations.english;

  const [compactMode, setCompactMode] = useState(
    () => localStorage.getItem("compactMode") === "true",
  );

  const [animations, setAnimations] = useState(
    () => localStorage.getItem("animations") !== "false",
  );

  const isDark = theme === "dark";

  useEffect(() => {
    document.documentElement.classList.toggle("compact-mode", compactMode);

    localStorage.setItem("compactMode", String(compactMode));
  }, [compactMode]);

  useEffect(() => {
    document.documentElement.classList.toggle("no-animations", !animations);

    localStorage.setItem("animations", String(animations));
  }, [animations]);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-slate-100 px-6 py-5 dark:border-slate-800">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
          <Palette size={22} />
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

      {/* Content */}
      <div className="space-y-6 px-6 py-5">
        {/* Theme */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold text-slate-800 dark:text-slate-200">
              {t.theme}
            </p>

            <p className="text-sm text-slate-500 dark:text-slate-400">
              {t.themeDescription}
            </p>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className={`flex items-center gap-3 rounded-xl border px-4 py-2 text-sm font-semibold transition ${
              isDark
                ? "border-slate-700 bg-slate-800 text-white hover:bg-slate-700"
                : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
            {isDark ? t.darkMode : t.lightMode}
          </button>
        </div>

        <div className="border-t border-slate-100 dark:border-slate-800" />

        {/* Compact Mode */}
        <AppearanceToggle
          icon={<Minimize2 size={20} />}
          title={t.compactMode}
          description={t.compactDescription}
          enabled={compactMode}
          onToggle={() => setCompactMode((prev) => !prev)}
        />

        {/* Animations */}
        <AppearanceToggle
          icon={<Sparkles size={20} />}
          title={t.animations}
          description={t.animationsDescription}
          enabled={animations}
          onToggle={() => setAnimations((prev) => !prev)}
        />
      </div>
    </div>
  );
}

function AppearanceToggle({ icon, title, description, enabled, onToggle }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
          {icon}
        </div>

        <div>
          <p className="font-semibold text-slate-800 dark:text-slate-200">
            {title}
          </p>

          <p className="text-sm text-slate-500 dark:text-slate-400">
            {description}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onToggle}
        aria-pressed={enabled}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200 ${
          enabled ? "bg-emerald-600" : "bg-slate-300 dark:bg-slate-700"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-all duration-200 ${
            enabled ? "right-1" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}

export default Appearance;
