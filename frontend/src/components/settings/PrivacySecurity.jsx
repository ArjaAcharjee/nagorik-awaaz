import { useEffect, useState } from "react";
import { LockKeyhole, LoaderCircle } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext.jsx";

const API_URL = "http://localhost:5000/api/preferences";

const translations = {
  english: {
    title: "Privacy & Security",
    subtitle: "Control your privacy and account visibility.",
    loading: "Loading privacy settings...",
    profileVisibility: "Profile Visibility",
    profileVisibilityDesc: "Choose who can see your profile.",
    public: "Public",
    private: "Private",
    loginAlerts: "Login Alerts",
    loginAlertsDesc: "Get notified about account login activity.",
    activityStatus: "Activity Status",
    activityStatusDesc: "Allow others to see your activity status.",
    saving: "Saving changes...",
    success: "Settings updated successfully.",
    login: "Please login again.",
    loadError: "Failed to load preferences.",
    saveError: "Failed to update preference.",
    failed: "Something went wrong. Please try again.",
    toggle: "Toggle",
  },

  bengali: {
    title: "গোপনীয়তা ও নিরাপত্তা",
    subtitle: "আপনার গোপনীয়তা এবং অ্যাকাউন্টের দৃশ্যমানতা নিয়ন্ত্রণ করুন।",
    loading: "গোপনীয়তার সেটিংস লোড হচ্ছে...",
    profileVisibility: "প্রোফাইলের দৃশ্যমানতা",
    profileVisibilityDesc: "কে আপনার প্রোফাইল দেখতে পারবে তা নির্বাচন করুন।",
    public: "সর্বজনীন",
    private: "ব্যক্তিগত",
    loginAlerts: "লগইন সতর্কতা",
    loginAlertsDesc: "অ্যাকাউন্টে লগইন সংক্রান্ত কার্যকলাপের বিজ্ঞপ্তি পান।",
    activityStatus: "কার্যকলাপের অবস্থা",
    activityStatusDesc: "অন্যদের আপনার কার্যকলাপের অবস্থা দেখতে দিন।",
    saving: "পরিবর্তন সংরক্ষণ হচ্ছে...",
    success: "সেটিংস সফলভাবে আপডেট হয়েছে।",
    login: "অনুগ্রহ করে আবার লগইন করুন।",
    loadError: "সেটিংস লোড করা যায়নি।",
    saveError: "সেটিংস আপডেট করা যায়নি।",
    failed: "কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করুন।",
    toggle: "পরিবর্তন করুন",
  },

  hindi: {
    title: "गोपनीयता और सुरक्षा",
    subtitle: "अपनी गोपनीयता और अकाउंट की दृश्यता नियंत्रित करें।",
    loading: "गोपनीयता सेटिंग्स लोड हो रही हैं...",
    profileVisibility: "प्रोफ़ाइल की दृश्यता",
    profileVisibilityDesc: "चुनें कि आपकी प्रोफ़ाइल कौन देख सकता है।",
    public: "सार्वजनिक",
    private: "निजी",
    loginAlerts: "लॉगिन अलर्ट",
    loginAlertsDesc: "अकाउंट लॉगिन गतिविधि के बारे में सूचनाएँ प्राप्त करें।",
    activityStatus: "गतिविधि स्थिति",
    activityStatusDesc: "दूसरों को आपकी गतिविधि स्थिति देखने की अनुमति दें।",
    saving: "बदलाव सेव हो रहे हैं...",
    success: "सेटिंग्स सफलतापूर्वक अपडेट हो गई हैं।",
    login: "कृपया दोबारा लॉगिन करें।",
    loadError: "सेटिंग्स लोड नहीं हो सकीं।",
    saveError: "सेटिंग अपडेट नहीं हो सकी।",
    failed: "कुछ गलत हो गया। कृपया फिर से कोशिश करें।",
    toggle: "बदलें",
  },
};

function PrivacySecurity() {
  const { language } = useLanguage();

  const currentLanguage = translations[language] || translations.english;

  const [profileVisibility, setProfileVisibility] = useState("public");
  const [loginAlerts, setLoginAlerts] = useState(true);
  const [activityStatus, setActivityStatus] = useState(true);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const token = localStorage.getItem("token");

  // LOAD PREFERENCES FROM DATABASE
  useEffect(() => {
    const fetchPreferences = async () => {
      try {
        if (!token) {
          throw new Error("login");
        }

        const response = await fetch(API_URL, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok || data.success === false) {
          throw new Error("loadError");
        }

        const preferences = data.preferences || {};

        setProfileVisibility(preferences.profileVisibility ?? "public");
        setLoginAlerts(preferences.loginAlerts ?? true);
        setActivityStatus(preferences.activityStatus ?? true);
      } catch (error) {
        console.error("Load Privacy Settings Error:", error);

        setMessage(
          translations[language]?.[error.message] ||
            translations.english[error.message] ||
            currentLanguage.loadError,
        );
        setMessageType("error");
      } finally {
        setLoading(false);
      }
    };

    fetchPreferences();
  }, [token]);

  // SAVE PREFERENCE TO DATABASE
  const savePreference = async (key, value, setter) => {
    if (saving || loading) return;

    try {
      setSaving(key);
      setMessage("");
      setMessageType("");

      if (!token) {
        throw new Error("login");
      }

      const response = await fetch(API_URL, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ [key]: value }),
      });

      const data = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error("saveError");
      }

      // UPDATE UI ONLY AFTER SUCCESSFUL DATABASE SAVE
      const preferences = data.preferences;

      if (preferences) {
        setProfileVisibility(preferences.profileVisibility ?? "public");
        setLoginAlerts(preferences.loginAlerts ?? true);
        setActivityStatus(preferences.activityStatus ?? true);
      } else {
        setter(value);
      }

      setMessage("success");
      setMessageType("success");
    } catch (error) {
      console.error("Save Privacy Settings Error:", error);

      setMessage(
        translations[language]?.[error.message] ||
          translations.english[error.message] ||
          currentLanguage.failed,
      );
      setMessageType("error");
    } finally {
      setSaving("");
    }
  };

  const handleVisibilityChange = (value) => {
    savePreference("profileVisibility", value, setProfileVisibility);
  };

  const handleLoginAlerts = (value) => {
    savePreference("loginAlerts", value, setLoginAlerts);
  };

  const handleActivityStatus = (value) => {
    savePreference("activityStatus", value, setActivityStatus);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white p-10 text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
        <LoaderCircle size={18} className="animate-spin" />
        {currentLanguage.loading}
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center gap-3 border-b border-slate-100 px-6 py-5 dark:border-slate-800">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
          <LockKeyhole size={22} />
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

      {/* Status Message */}
      {message && (
        <p
          role="status"
          className={`mx-6 mt-4 text-sm ${
            messageType === "success"
              ? "text-emerald-600 dark:text-emerald-400"
              : "text-red-600 dark:text-red-400"
          }`}
        >
          {currentLanguage[message] || message}
        </p>
      )}

      {saving && (
        <p className="mx-6 mt-3 text-xs text-slate-400">
          {currentLanguage.saving}
        </p>
      )}

      <div className="divide-y divide-slate-100 dark:divide-slate-800">
        {/* Profile Visibility */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5">
          <div>
            <h3 className="font-semibold text-slate-800 dark:text-slate-200">
              {currentLanguage.profileVisibility}
            </h3>

            <p className="text-sm text-slate-500 dark:text-slate-400">
              {currentLanguage.profileVisibilityDesc}
            </p>
          </div>

          <select
            value={profileVisibility}
            onChange={(e) => handleVisibilityChange(e.target.value)}
            disabled={Boolean(saving)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 outline-none focus:border-emerald-500 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          >
            <option value="public">{currentLanguage.public}</option>
            <option value="private">{currentLanguage.private}</option>
          </select>
        </div>

        {/* Login Alerts */}
        <SettingToggle
          title={currentLanguage.loginAlerts}
          description={currentLanguage.loginAlertsDesc}
          enabled={loginAlerts}
          onChange={handleLoginAlerts}
          loading={saving === "loginAlerts"}
          disabled={Boolean(saving)}
          toggleLabel={currentLanguage.toggle}
        />

        {/* Activity Status */}
        <SettingToggle
          title={currentLanguage.activityStatus}
          description={currentLanguage.activityStatusDesc}
          enabled={activityStatus}
          onChange={handleActivityStatus}
          loading={saving === "activityStatus"}
          disabled={Boolean(saving)}
          toggleLabel={currentLanguage.toggle}
        />
      </div>
    </div>
  );
}

function SettingToggle({
  title,
  description,
  enabled,
  onChange,
  loading,
  disabled,
  toggleLabel,
}) {
  return (
    <div className="flex items-center justify-between gap-4 px-6 py-5">
      <div>
        <h3 className="font-semibold text-slate-800 dark:text-slate-200">
          {title}
        </h3>

        <p className="text-sm text-slate-500 dark:text-slate-400">
          {description}
        </p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={enabled}
        aria-label={`${toggleLabel} ${title}`}
        onClick={() => onChange(!enabled)}
        disabled={disabled}
        className={`relative h-6 w-11 shrink-0 rounded-full transition disabled:cursor-not-allowed ${
          enabled ? "bg-emerald-600" : "bg-slate-300 dark:bg-slate-700"
        } ${loading ? "opacity-50" : ""}`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
            enabled ? "left-6" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}

export default PrivacySecurity;
