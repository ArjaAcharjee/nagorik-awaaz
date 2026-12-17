import {
  Settings,
  Bell,
  ShieldCheck,
  KeyRound,
  MapPin,
  Palette,
  Globe,
  Database,
  CircleHelp,
  ChevronRight,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext.jsx";

const translations = {
  english: {
    menu: "Settings Menu",
    general: "General",
    generalDesc: "Basic preferences",
    notifications: "Notifications",
    notificationsDesc: "Manage alerts",
    privacy: "Privacy & Security",
    privacyDesc: "Manage privacy",
    account: "Account Settings",
    accountDesc: "Manage your account",
    location: "Location",
    locationDesc: "Manage your location",
    appearance: "Appearance",
    appearanceDesc: "Theme and display",
    language: "Language",
    languageDesc: "Choose your language",
    data: "Data & Storage",
    dataDesc: "Manage your data",
    help: "Help & Support",
    helpDesc: "Get help or contact us",
  },

  bengali: {
    menu: "সেটিংস মেনু",
    general: "সাধারণ",
    generalDesc: "মৌলিক পছন্দসমূহ",
    notifications: "নোটিফিকেশন",
    notificationsDesc: "সতর্কতা পরিচালনা করুন",
    privacy: "গোপনীয়তা ও নিরাপত্তা",
    privacyDesc: "গোপনীয়তা পরিচালনা করুন",
    account: "অ্যাকাউন্ট সেটিংস",
    accountDesc: "আপনার অ্যাকাউন্ট পরিচালনা করুন",
    location: "লোকেশন",
    locationDesc: "আপনার লোকেশন পরিচালনা করুন",
    appearance: "অ্যাপিয়ারেন্স",
    appearanceDesc: "থিম ও ডিসপ্লে",
    language: "ভাষা",
    languageDesc: "আপনার ভাষা নির্বাচন করুন",
    data: "ডেটা ও স্টোরেজ",
    dataDesc: "আপনার ডেটা পরিচালনা করুন",
    help: "সাহায্য ও সাপোর্ট",
    helpDesc: "সাহায্য পান অথবা যোগাযোগ করুন",
  },

  hindi: {
    menu: "सेटिंग्स मेनू",
    general: "सामान्य",
    generalDesc: "बुनियादी प्राथमिकताएँ",
    notifications: "नोटिफिकेशन",
    notificationsDesc: "अलर्ट मैनेज करें",
    privacy: "गोपनीयता और सुरक्षा",
    privacyDesc: "गोपनीयता मैनेज करें",
    account: "अकाउंट सेटिंग्स",
    accountDesc: "अपना अकाउंट मैनेज करें",
    location: "लोकेशन",
    locationDesc: "अपनी लोकेशन मैनेज करें",
    appearance: "दिखावट",
    appearanceDesc: "थीम और डिस्प्ले",
    language: "भाषा",
    languageDesc: "अपनी भाषा चुनें",
    data: "डेटा और स्टोरेज",
    dataDesc: "अपना डेटा मैनेज करें",
    help: "मदद और सपोर्ट",
    helpDesc: "मदद प्राप्त करें या संपर्क करें",
  },
};

function SettingsNav({ activeSection, onNavigate }) {
  const { language } = useLanguage();

  const currentLanguage = translations[language] || translations.english;

  const items = [
    {
      id: "general-settings",
      icon: Settings,
      title: currentLanguage.general,
      description: currentLanguage.generalDesc,
    },
    {
      id: "notifications-settings",
      icon: Bell,
      title: currentLanguage.notifications,
      description: currentLanguage.notificationsDesc,
    },
    {
      id: "privacy-security",
      icon: ShieldCheck,
      title: currentLanguage.privacy,
      description: currentLanguage.privacyDesc,
    },
    {
      id: "account-settings",
      icon: KeyRound,
      title: currentLanguage.account,
      description: currentLanguage.accountDesc,
    },
    {
      id: "location-settings",
      icon: MapPin,
      title: currentLanguage.location,
      description: currentLanguage.locationDesc,
    },
    {
      id: "appearance-settings",
      icon: Palette,
      title: currentLanguage.appearance,
      description: currentLanguage.appearanceDesc,
    },
    {
      id: "language-region",
      icon: Globe,
      title: currentLanguage.language,
      description: currentLanguage.languageDesc,
    },
    {
      id: "data-storage",
      icon: Database,
      title: currentLanguage.data,
      description: currentLanguage.dataDesc,
    },
    {
      id: "help-support",
      icon: CircleHelp,
      title: currentLanguage.help,
      description: currentLanguage.helpDesc,
    },
  ];

  const handleNavigation = (id) => {
    if (id === "help-support") {
      document.getElementById("help-support")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      return;
    }

    onNavigate(id);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-3 px-3 pt-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
          {currentLanguage.menu}
        </h3>
      </div>

      {items.map((item) => {
        const isActive = activeSection === item.id;
        const Icon = item.icon;

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => handleNavigation(item.id)}
            className={`mb-1 flex w-full items-center gap-3 rounded-xl border-l-4 px-3 py-3 text-left transition-all duration-200 ${
              isActive
                ? "border-emerald-600 bg-emerald-50 text-emerald-800 shadow-sm dark:bg-emerald-950/40 dark:text-emerald-300"
                : "border-transparent text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800"
            }`}
          >
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                isActive
                  ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300"
                  : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
              }`}
            >
              <Icon size={19} />
            </span>

            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold">{item.title}</span>

              <span className="mt-0.5 block text-xs text-slate-500 dark:text-slate-400">
                {item.description}
              </span>
            </span>

            {isActive && (
              <ChevronRight
                size={18}
                className="shrink-0 text-emerald-600 dark:text-emerald-400"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}

export default SettingsNav;
