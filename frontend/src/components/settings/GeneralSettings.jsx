import { useEffect, useState } from "react";
import { Settings } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext.jsx";

const API_URL = "http://localhost:5000/api/preferences";

const translations = {
  english: {
    title: "General Settings",
    subtitle: "Customize your app experience.",
    loading: "Loading settings...",
    defaultView: "Default View",
    defaultViewDesc: "Choose the page you see after login",
    dashboard: "Dashboard",
    reports: "My Reports",
    notifications: "Notifications",
    profile: "Profile",
    itemsPerPage: "Items per page",
    itemsPerPageDesc: "Number of reports to show per page",
    showMap: "Show map on dashboard",
    showMapDesc: "Display nearby issues on dashboard",
    enableSound: "Enable sound",
    enableSoundDesc: "Play sound for important notifications",
    saved: "Settings saved successfully.",
    saving: "Saving...",
    loginLoad: "Please login again to load your settings.",
    loginSave: "Please login again to save your settings.",
    loadError: "Unable to load settings.",
    saveError: "Unable to save settings.",
  },

  bengali: {
    title: "সাধারণ সেটিংস",
    subtitle: "আপনার অ্যাপ ব্যবহারের অভিজ্ঞতা কাস্টমাইজ করুন।",
    loading: "সেটিংস লোড হচ্ছে...",
    defaultView: "ডিফল্ট ভিউ",
    defaultViewDesc: "লগইন করার পর কোন পেজটি দেখতে চান তা নির্বাচন করুন",
    dashboard: "ড্যাশবোর্ড",
    reports: "আমার রিপোর্ট",
    notifications: "নোটিফিকেশন",
    profile: "প্রোফাইল",
    itemsPerPage: "প্রতি পেজে আইটেম",
    itemsPerPageDesc: "প্রতি পেজে কতগুলি রিপোর্ট দেখানো হবে",
    showMap: "ড্যাশবোর্ডে ম্যাপ দেখান",
    showMapDesc: "ড্যাশবোর্ডে কাছাকাছি সমস্যাগুলি দেখান",
    enableSound: "সাউন্ড চালু করুন",
    enableSoundDesc: "গুরুত্বপূর্ণ নোটিফিকেশনের জন্য সাউন্ড চালু রাখুন",
    saved: "সেটিংস সফলভাবে সংরক্ষিত হয়েছে।",
    saving: "সংরক্ষণ হচ্ছে...",
    loginLoad: "সেটিংস লোড করতে আবার লগইন করুন।",
    loginSave: "সেটিংস সংরক্ষণ করতে আবার লগইন করুন।",
    loadError: "সেটিংস লোড করা যায়নি।",
    saveError: "সেটিংস সংরক্ষণ করা যায়নি।",
  },

  hindi: {
    title: "सामान्य सेटिंग्स",
    subtitle: "अपने ऐप के अनुभव को कस्टमाइज़ करें।",
    loading: "सेटिंग्स लोड हो रही हैं...",
    defaultView: "डिफ़ॉल्ट व्यू",
    defaultViewDesc: "लॉगिन के बाद दिखने वाला पेज चुनें",
    dashboard: "डैशबोर्ड",
    reports: "मेरी रिपोर्ट",
    notifications: "सूचनाएँ",
    profile: "प्रोफ़ाइल",
    itemsPerPage: "प्रति पेज आइटम",
    itemsPerPageDesc: "प्रति पेज दिखाए जाने वाले रिपोर्ट की संख्या",
    showMap: "डैशबोर्ड पर मैप दिखाएँ",
    showMapDesc: "डैशबोर्ड पर आसपास की समस्याएँ दिखाएँ",
    enableSound: "साउंड चालू करें",
    enableSoundDesc: "महत्वपूर्ण सूचनाओं के लिए साउंड चलाएँ",
    saved: "सेटिंग्स सफलतापूर्वक सेव हो गई हैं।",
    saving: "सेव हो रहा है...",
    loginLoad: "सेटिंग्स लोड करने के लिए दोबारा लॉगिन करें।",
    loginSave: "सेटिंग्स सेव करने के लिए दोबारा लॉगिन करें।",
    loadError: "सेटिंग्स लोड नहीं हो सकीं।",
    saveError: "सेटिंग्स सेव नहीं हो सकीं।",
  },
};

function GeneralSettings() {
  const { language } = useLanguage();

  const currentLanguage = translations[language] || translations.english;

  const [defaultView, setDefaultView] = useState("dashboard");
  const [itemsPerPage, setItemsPerPage] = useState("10");
  const [showMap, setShowMap] = useState(true);
  const [enableSound, setEnableSound] = useState(true);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  // LOAD SETTINGS FROM BACKEND
  useEffect(() => {
    const fetchSettings = async () => {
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

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error("loadError");
        }

        const preferences = data.preferences;

        setDefaultView(preferences.defaultView || "dashboard");
        setItemsPerPage(String(preferences.itemsPerPage || 10));
        setShowMap(Boolean(preferences.showMap));
        setEnableSound(Boolean(preferences.enableSound));
      } catch (error) {
        console.error("Load General Settings Error:", error);

        setMessage(error.message === "loginLoad" ? "loginLoad" : "loadError");
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, []);

  // SAVE SETTINGS TO BACKEND
  const saveSetting = async (setting, value) => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("loginSave");
      }

      setSaving(true);
      setMessage("");

      const response = await fetch(API_URL, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          [setting]: value,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error("saveError");
      }

      setMessage("saved");
    } catch (error) {
      console.error("Save General Settings Error:", error);

      setMessage(error.message === "loginSave" ? "loginSave" : "saveError");
    } finally {
      setSaving(false);
    }
  };

  // HANDLE SETTING CHANGES
  const handleDefaultView = (value) => {
    setDefaultView(value);
    saveSetting("defaultView", value);
  };

  const handleItemsPerPage = (value) => {
    setItemsPerPage(value);
    saveSetting("itemsPerPage", Number(value));
  };

  const handleShowMap = () => {
    const newValue = !showMap;
    setShowMap(newValue);
    saveSetting("showMap", newValue);
  };

  const handleEnableSound = () => {
    const newValue = !enableSound;
    setEnableSound(newValue);
    saveSetting("enableSound", newValue);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-slate-100 px-6 py-5 dark:border-slate-800">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
          <Settings size={22} />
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

      {/* Settings */}
      <div className="space-y-5 px-6 py-5">
        {loading ? (
          <p className="py-4 text-center text-sm text-slate-500 dark:text-slate-400">
            {currentLanguage.loading}
          </p>
        ) : (
          <>
            {/* Default View */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold text-slate-800 dark:text-slate-200">
                  {currentLanguage.defaultView}
                </p>

                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {currentLanguage.defaultViewDesc}
                </p>
              </div>

              <select
                value={defaultView}
                onChange={(e) => handleDefaultView(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 outline-none transition focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              >
                <option value="dashboard">{currentLanguage.dashboard}</option>

                <option value="reports">{currentLanguage.reports}</option>

                <option value="notifications">
                  {currentLanguage.notifications}
                </option>

                <option value="profile">{currentLanguage.profile}</option>
              </select>
            </div>

            {/* Items Per Page */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold text-slate-800 dark:text-slate-200">
                  {currentLanguage.itemsPerPage}
                </p>

                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {currentLanguage.itemsPerPageDesc}
                </p>
              </div>

              <select
                value={itemsPerPage}
                onChange={(e) => handleItemsPerPage(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 outline-none transition focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              >
                <option value="5">5</option>
                <option value="10">10</option>
                <option value="20">20</option>
                <option value="50">50</option>
              </select>
            </div>

            <div className="border-t border-slate-100 dark:border-slate-800" />

            {/* Show Map */}
            <SettingToggle
              title={currentLanguage.showMap}
              description={currentLanguage.showMapDesc}
              enabled={showMap}
              onToggle={handleShowMap}
            />

            {/* Enable Sound */}
            <SettingToggle
              title={currentLanguage.enableSound}
              description={currentLanguage.enableSoundDesc}
              enabled={enableSound}
              onToggle={handleEnableSound}
            />
          </>
        )}

        {/* Save Status */}
        {!loading && message && (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {currentLanguage[message] || message}
          </p>
        )}

        {!loading && saving && (
          <p className="text-xs text-slate-400">{currentLanguage.saving}</p>
        )}
      </div>
    </div>
  );
}

// TOGGLE COMPONENT
function SettingToggle({ title, description, enabled, onToggle }) {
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

export default GeneralSettings;
