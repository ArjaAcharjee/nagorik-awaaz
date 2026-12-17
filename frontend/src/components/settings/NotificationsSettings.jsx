import { useEffect, useState } from "react";
import { Bell } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext.jsx";

const API_URL = "http://localhost:5000/api/preferences";

const translations = {
  english: {
    title: "Notifications",
    subtitle: "Manage how you receive alerts.",
    loading: "Loading notification settings...",
    email: "Email Notifications",
    emailDesc: "Receive important updates through email",
    push: "Push Notifications",
    pushDesc: "Receive notifications on your device",
    report: "Report Updates",
    reportDesc: "Get notified when your report status changes",
    security: "Security Alerts",
    securityDesc: "Receive alerts about important account activity",
    saving: "Saving...",
    success: "Notification settings saved successfully.",
    login: "Please login again.",
    loadError: "Unable to load notification settings.",
    saveError: "Unable to save notification settings.",
    failed: "Something went wrong. Please try again.",
  },

  bengali: {
    title: "নোটিফিকেশন",
    subtitle: "আপনি কীভাবে নোটিফিকেশন পাবেন তা পরিচালনা করুন।",
    loading: "নোটিফিকেশন সেটিংস লোড হচ্ছে...",
    email: "ইমেইল নোটিফিকেশন",
    emailDesc: "ইমেইলের মাধ্যমে গুরুত্বপূর্ণ আপডেট পান",
    push: "পুশ নোটিফিকেশন",
    pushDesc: "আপনার ডিভাইসে নোটিফিকেশন পান",
    report: "রিপোর্ট আপডেট",
    reportDesc: "আপনার রিপোর্টের স্ট্যাটাস পরিবর্তন হলে নোটিফিকেশন পান",
    security: "নিরাপত্তা সতর্কতা",
    securityDesc: "অ্যাকাউন্টের গুরুত্বপূর্ণ কার্যকলাপ সম্পর্কে সতর্কতা পান",
    saving: "সংরক্ষণ হচ্ছে...",
    success: "নোটিফিকেশন সেটিংস সফলভাবে সংরক্ষিত হয়েছে।",
    login: "অনুগ্রহ করে আবার লগইন করুন।",
    loadError: "নোটিফিকেশন সেটিংস লোড করা যায়নি।",
    saveError: "নোটিফিকেশন সেটিংস সংরক্ষণ করা যায়নি।",
    failed: "কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করুন।",
  },

  hindi: {
    title: "नोटिफिकेशन",
    subtitle: "आपको अलर्ट कैसे मिलेंगे, इसे मैनेज करें।",
    loading: "नोटिफिकेशन सेटिंग्स लोड हो रही हैं...",
    email: "ईमेल नोटिफिकेशन",
    emailDesc: "ईमेल के माध्यम से महत्वपूर्ण अपडेट प्राप्त करें",
    push: "पुश नोटिफिकेशन",
    pushDesc: "अपने डिवाइस पर नोटिफिकेशन प्राप्त करें",
    report: "रिपोर्ट अपडेट",
    reportDesc: "आपकी रिपोर्ट का स्टेटस बदलने पर नोटिफिकेशन प्राप्त करें",
    security: "सुरक्षा अलर्ट",
    securityDesc:
      "अकाउंट की महत्वपूर्ण गतिविधियों के बारे में अलर्ट प्राप्त करें",
    saving: "सेव हो रहा है...",
    success: "नोटिफिकेशन सेटिंग्स सफलतापूर्वक सेव हो गई हैं।",
    login: "कृपया दोबारा लॉगिन करें।",
    loadError: "नोटिफिकेशन सेटिंग्स लोड नहीं हो सकीं।",
    saveError: "नोटिफिकेशन सेटिंग्स सेव नहीं हो सकीं।",
    failed: "कुछ गलत हो गया। कृपया फिर से कोशिश करें।",
  },
};

function NotificationsSettings() {
  const { language } = useLanguage();

  const currentLanguage = translations[language] || translations.english;

  const [email, setEmail] = useState(true);
  const [push, setPush] = useState(true);
  const [reportUpdates, setReportUpdates] = useState(true);
  const [securityAlerts, setSecurityAlerts] = useState(true);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  // LOAD NOTIFICATION SETTINGS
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

        const preferences = data.preferences || {};

        setEmail(preferences.email ?? true);
        setPush(preferences.push ?? true);
        setReportUpdates(preferences.reportUpdates ?? true);
        setSecurityAlerts(preferences.securityAlerts ?? true);
      } catch (error) {
        console.error("Load Notification Settings Error:", error);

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

    fetchSettings();
  }, []);

  // SAVE NOTIFICATION SETTINGS
  const saveSetting = async (setting, value, setter) => {
    if (saving || loading) return;

    try {
      setSaving(true);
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
          [setting]: value,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error("saveError");
      }

      // UPDATE UI AFTER SUCCESSFUL DATABASE SAVE
      setter(value);

      setMessage("success");
      setMessageType("success");
    } catch (error) {
      console.error("Save Notification Settings Error:", error);

      setMessage(
        translations[language]?.[error.message] ||
          translations.english[error.message] ||
          currentLanguage.failed,
      );
      setMessageType("error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-slate-100 px-6 py-5 dark:border-slate-800">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400">
          <Bell size={21} />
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
      <div className="space-y-6 px-6 py-5">
        {loading ? (
          <p className="py-4 text-center text-sm text-slate-500 dark:text-slate-400">
            {currentLanguage.loading}
          </p>
        ) : (
          <>
            <Toggle
              title={currentLanguage.email}
              description={currentLanguage.emailDesc}
              enabled={email}
              disabled={saving}
              onToggle={() => saveSetting("email", !email, setEmail)}
            />

            <Toggle
              title={currentLanguage.push}
              description={currentLanguage.pushDesc}
              enabled={push}
              disabled={saving}
              onToggle={() => saveSetting("push", !push, setPush)}
            />

            <div className="border-t border-slate-100 dark:border-slate-800" />

            <Toggle
              title={currentLanguage.report}
              description={currentLanguage.reportDesc}
              enabled={reportUpdates}
              disabled={saving}
              onToggle={() =>
                saveSetting("reportUpdates", !reportUpdates, setReportUpdates)
              }
            />

            <Toggle
              title={currentLanguage.security}
              description={currentLanguage.securityDesc}
              enabled={securityAlerts}
              disabled={saving}
              onToggle={() =>
                saveSetting(
                  "securityAlerts",
                  !securityAlerts,
                  setSecurityAlerts,
                )
              }
            />
          </>
        )}

        {/* Save Status */}
        {!loading && message && (
          <p
            role="status"
            className={`text-sm ${
              messageType === "success"
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-red-600 dark:text-red-400"
            }`}
          >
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
function Toggle({ title, description, enabled, disabled, onToggle }) {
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
        disabled={disabled}
        aria-pressed={enabled}
        aria-label={`Toggle ${title}`}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${
          enabled ? "bg-emerald-600" : "bg-slate-300 dark:bg-slate-700"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-all ${
            enabled ? "right-1" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}

export default NotificationsSettings;
