import { useEffect, useState } from "react";
import { useLanguage } from "../../context/LanguageContext.jsx";

const API_URL = "http://localhost:5000/api/preferences";

const translations = {
  english: {
    title: "Location Settings",
    subtitle: "Manage location-based features.",
    loading: "Loading location settings...",
    location: "Location Access",
    locationDesc: "Allow Nagorik Awaaz to use your location",
    nearby: "Nearby Issues",
    nearbyDesc: "Show civic issues near your location",
    accuracy: "High Accuracy",
    accuracyDesc: "Use precise location for better results",
    autoDetect: "Auto-detect Area",
    autoDetectDesc: "Automatically detect your current area",
    saving: "Saving changes...",
    success: "Location settings updated successfully.",
    login: "Please login to load your settings.",
    loadError: "Unable to load location settings.",
    updateError: "Unable to update settings.",
    failed: "Failed to update settings.",
    toggle: "Toggle",
  },

  bengali: {
    title: "লোকেশন সেটিংস",
    subtitle: "লোকেশন-ভিত্তিক ফিচারগুলি পরিচালনা করুন।",
    loading: "লোকেশন সেটিংস লোড হচ্ছে...",
    location: "লোকেশন অ্যাক্সেস",
    locationDesc: "Nagorik Awaaz-কে আপনার লোকেশন ব্যবহার করার অনুমতি দিন",
    nearby: "কাছাকাছি সমস্যা",
    nearbyDesc: "আপনার লোকেশনের কাছাকাছি নাগরিক সমস্যাগুলি দেখান",
    accuracy: "উচ্চ নির্ভুলতা",
    accuracyDesc: "আরও ভালো ফলাফলের জন্য সঠিক লোকেশন ব্যবহার করুন",
    autoDetect: "এলাকা স্বয়ংক্রিয়ভাবে শনাক্ত করুন",
    autoDetectDesc: "আপনার বর্তমান এলাকা স্বয়ংক্রিয়ভাবে শনাক্ত করুন",
    saving: "পরিবর্তন সংরক্ষণ হচ্ছে...",
    success: "লোকেশন সেটিংস সফলভাবে আপডেট হয়েছে।",
    login: "সেটিংস লোড করতে অনুগ্রহ করে লগইন করুন।",
    loadError: "লোকেশন সেটিংস লোড করা যায়নি।",
    updateError: "সেটিংস আপডেট করা যায়নি।",
    failed: "সেটিংস আপডেট করতে ব্যর্থ হয়েছে।",
    toggle: "পরিবর্তন করুন",
  },

  hindi: {
    title: "लोकेशन सेटिंग्स",
    subtitle: "लोकेशन-आधारित सुविधाओं को मैनेज करें।",
    loading: "लोकेशन सेटिंग्स लोड हो रही हैं...",
    location: "लोकेशन एक्सेस",
    locationDesc: "Nagorik Awaaz को आपकी लोकेशन इस्तेमाल करने की अनुमति दें",
    nearby: "आस-पास की समस्याएँ",
    nearbyDesc: "अपनी लोकेशन के पास की नागरिक समस्याएँ दिखाएँ",
    accuracy: "उच्च सटीकता",
    accuracyDesc: "बेहतर परिणामों के लिए सटीक लोकेशन का उपयोग करें",
    autoDetect: "क्षेत्र का ऑटो-डिटेक्शन",
    autoDetectDesc: "अपने वर्तमान क्षेत्र का अपने आप पता लगाएँ",
    saving: "बदलाव सेव हो रहे हैं...",
    success: "लोकेशन सेटिंग्स सफलतापूर्वक अपडेट हो गई हैं।",
    login: "अपनी सेटिंग्स लोड करने के लिए कृपया लॉगिन करें।",
    loadError: "लोकेशन सेटिंग्स लोड नहीं हो सकीं।",
    updateError: "सेटिंग्स अपडेट नहीं हो सकीं।",
    failed: "सेटिंग्स अपडेट करने में विफल।",
    toggle: "बदलें",
  },
};

function LocationSettings() {
  const { language } = useLanguage();

  const currentLanguage = translations[language] || translations.english;

  const [settings, setSettings] = useState({
    location: true,
    nearbyIssues: true,
    highAccuracy: true,
    autoDetectArea: true,
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  // LOAD SETTINGS FROM DATABASE
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          throw new Error("login");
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

        setSettings({
          location: data.preferences.location,
          nearbyIssues: data.preferences.nearbyIssues,
          highAccuracy: data.preferences.highAccuracy,
          autoDetectArea: data.preferences.autoDetectArea,
        });
      } catch (error) {
        console.error("Location Settings Error:", error);

        setMessage(currentLanguage[error.message] || currentLanguage.loadError);
        setMessageType("error");
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, []);

  // UPDATE SETTINGS IN DATABASE
  const handleToggle = async (key) => {
    if (saving || loading) return;

    const newValue = !settings[key];

    try {
      setSaving(key);
      setMessage("");
      setMessageType("");

      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("login");
      }

      const response = await fetch(API_URL, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          [key]: newValue,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error("updateError");
      }

      // UPDATE UI WITH SAVED DATABASE VALUES
      setSettings({
        location: data.preferences.location,
        nearbyIssues: data.preferences.nearbyIssues,
        highAccuracy: data.preferences.highAccuracy,
        autoDetectArea: data.preferences.autoDetectArea,
      });

      setMessage("success");
      setMessageType("success");
    } catch (error) {
      console.error("Update Location Settings Error:", error);

      setMessage(currentLanguage[error.message] || currentLanguage.failed);
      setMessageType("error");
    } finally {
      setSaving("");
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4 dark:border-slate-800">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-lg dark:bg-emerald-950">
          📍
        </div>

        <div className="min-w-0">
          <h2 className="font-bold text-slate-900 dark:text-white">
            {currentLanguage.title}
          </h2>

          <p className="text-sm text-slate-500 dark:text-slate-400">
            {currentLanguage.subtitle}
          </p>
        </div>
      </div>

      {/* Settings */}
      <div className="space-y-5 px-5 py-4">
        {loading ? (
          <p className="py-4 text-center text-sm text-slate-500">
            {currentLanguage.loading}
          </p>
        ) : (
          <>
            <SettingToggle
              title={currentLanguage.location}
              description={currentLanguage.locationDesc}
              enabled={settings.location}
              disabled={Boolean(saving)}
              onToggle={() => handleToggle("location")}
              toggleLabel={currentLanguage.toggle}
            />

            <SettingToggle
              title={currentLanguage.nearby}
              description={currentLanguage.nearbyDesc}
              enabled={settings.nearbyIssues}
              disabled={Boolean(saving)}
              onToggle={() => handleToggle("nearbyIssues")}
              toggleLabel={currentLanguage.toggle}
            />

            <SettingToggle
              title={currentLanguage.accuracy}
              description={currentLanguage.accuracyDesc}
              enabled={settings.highAccuracy}
              disabled={Boolean(saving)}
              onToggle={() => handleToggle("highAccuracy")}
              toggleLabel={currentLanguage.toggle}
            />

            <SettingToggle
              title={currentLanguage.autoDetect}
              description={currentLanguage.autoDetectDesc}
              enabled={settings.autoDetectArea}
              disabled={Boolean(saving)}
              onToggle={() => handleToggle("autoDetectArea")}
              toggleLabel={currentLanguage.toggle}
            />
          </>
        )}

        {/* Status Message */}
        {message && (
          <p
            role="status"
            className={`rounded-lg px-3 py-2 text-sm ${
              messageType === "success"
                ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400"
                : "bg-red-50 text-red-600 dark:bg-red-950 dark:text-red-400"
            }`}
          >
            {currentLanguage[message] || message}
          </p>
        )}

        {saving && (
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {currentLanguage.saving}
          </p>
        )}
      </div>
    </div>
  );
}

// REUSABLE TOGGLE
function SettingToggle({
  title,
  description,
  enabled,
  disabled,
  onToggle,
  toggleLabel,
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="min-w-0">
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
        disabled={disabled}
        aria-pressed={enabled}
        aria-label={`${toggleLabel} ${title}`}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60 ${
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

export default LocationSettings;
