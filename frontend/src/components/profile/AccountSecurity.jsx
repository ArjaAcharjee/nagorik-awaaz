import { useEffect, useState } from "react";
import {
  ShieldCheck,
  LockKeyhole,
  Shield,
  Link2,
  X,
  CheckCircle2,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

const API_URL = "http://localhost:5000/api/security";
const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;

function AccountSecurity() {
  const { language } = useLanguage();

  const translations = {
    english: {
      title: "Account Security",
      description: "Manage your account protection and connected accounts.",
      password: "Password",
      change: "Change",
      twoFactor: "Two-Factor Authentication",
      checkingStatus: "Checking status...",
      enabled: "Enabled",
      notEnabled: "Not Enabled",
      enable: "Enable",
      linkedAccounts: "Linked Accounts",
      linked: "Linked",
      notLinked: "Not linked",
      link: "Link",
      loading: "Loading...",
      changePassword: "Change Password",
      currentPassword: "Current Password",
      newPassword: "New Password (minimum 8 characters)",
      updating: "Updating...",
      updatePassword: "Update Password",
      verifyEmailOTP: "Verify Email OTP",
      otpDescription: "Enter the 6-digit verification code sent to your email.",
      enterOTP: "Enter 6-digit OTP",
      verifying: "Verifying...",
      verifyEnable: "Verify & Enable",
      closeModal: "Close modal",

      unable2FA: "Unable to load 2FA status.",
      passwordFailed: "Password change failed.",
      passwordSuccess: "Password changed successfully.",
      unableOTP: "Unable to send OTP.",
      otpSent: "OTP sent to your email.",
      otpFailed: "OTP verification failed.",
      twoFactorSuccess: "Two-factor authentication enabled.",
      googleNotConfigured: "Google Client ID is not configured.",
      googleNotLoaded: "Google Sign-In is not loaded. Please refresh the page.",
      googleFailed: "Google linking failed.",
      googleSuccess: "Google account linked successfully.",
    },

    bengali: {
      title: "অ্যাকাউন্ট নিরাপত্তা",
      description:
        "আপনার অ্যাকাউন্টের সুরক্ষা এবং সংযুক্ত অ্যাকাউন্ট পরিচালনা করুন।",
      password: "পাসওয়ার্ড",
      change: "পরিবর্তন",
      twoFactor: "টু-ফ্যাক্টর অথেন্টিকেশন",
      checkingStatus: "স্ট্যাটাস পরীক্ষা হচ্ছে...",
      enabled: "সক্রিয়",
      notEnabled: "সক্রিয় নয়",
      enable: "সক্রিয় করুন",
      linkedAccounts: "সংযুক্ত অ্যাকাউন্ট",
      linked: "সংযুক্ত",
      notLinked: "সংযুক্ত নয়",
      link: "সংযুক্ত করুন",
      loading: "লোড হচ্ছে...",
      changePassword: "পাসওয়ার্ড পরিবর্তন করুন",
      currentPassword: "বর্তমান পাসওয়ার্ড",
      newPassword: "নতুন পাসওয়ার্ড (কমপক্ষে ৮ অক্ষর)",
      updating: "আপডেট হচ্ছে...",
      updatePassword: "পাসওয়ার্ড আপডেট করুন",
      verifyEmailOTP: "ইমেইল OTP যাচাই করুন",
      otpDescription: "আপনার ইমেইলে পাঠানো ৬ সংখ্যার যাচাইকরণ কোড লিখুন।",
      enterOTP: "৬ সংখ্যার OTP লিখুন",
      verifying: "যাচাই হচ্ছে...",
      verifyEnable: "যাচাই করে সক্রিয় করুন",
      closeModal: "মডাল বন্ধ করুন",

      unable2FA: "টু-ফ্যাক্টর অথেন্টিকেশনের স্ট্যাটাস লোড করা যায়নি।",
      passwordFailed: "পাসওয়ার্ড পরিবর্তন করা যায়নি।",
      passwordSuccess: "পাসওয়ার্ড সফলভাবে পরিবর্তন হয়েছে।",
      unableOTP: "OTP পাঠানো যায়নি।",
      otpSent: "আপনার ইমেইলে OTP পাঠানো হয়েছে।",
      otpFailed: "OTP যাচাই করা যায়নি।",
      twoFactorSuccess: "টু-ফ্যাক্টর অথেন্টিকেশন সফলভাবে সক্রিয় হয়েছে।",
      googleNotConfigured: "Google Client ID কনফিগার করা নেই।",
      googleNotLoaded:
        "Google Sign-In লোড হয়নি। অনুগ্রহ করে পেজটি রিফ্রেশ করুন।",
      googleFailed: "Google অ্যাকাউন্ট সংযুক্ত করা যায়নি।",
      googleSuccess: "Google অ্যাকাউন্ট সফলভাবে সংযুক্ত হয়েছে।",
    },

    hindi: {
      title: "अकाउंट सुरक्षा",
      description: "अपने अकाउंट की सुरक्षा और जुड़े हुए अकाउंट प्रबंधित करें।",
      password: "पासवर्ड",
      change: "बदलें",
      twoFactor: "टू-फैक्टर ऑथेंटिकेशन",
      checkingStatus: "स्थिति जाँची जा रही है...",
      enabled: "सक्रिय",
      notEnabled: "सक्रिय नहीं",
      enable: "सक्रिय करें",
      linkedAccounts: "लिंक किए गए अकाउंट",
      linked: "लिंक किया गया",
      notLinked: "लिंक नहीं किया गया",
      link: "लिंक करें",
      loading: "लोड हो रहा है...",
      changePassword: "पासवर्ड बदलें",
      currentPassword: "वर्तमान पासवर्ड",
      newPassword: "नया पासवर्ड (कम से कम 8 अक्षर)",
      updating: "अपडेट हो रहा है...",
      updatePassword: "पासवर्ड अपडेट करें",
      verifyEmailOTP: "ईमेल OTP सत्यापित करें",
      otpDescription: "अपने ईमेल पर भेजा गया 6 अंकों का सत्यापन कोड दर्ज करें।",
      enterOTP: "6 अंकों का OTP दर्ज करें",
      verifying: "सत्यापन हो रहा है...",
      verifyEnable: "सत्यापित करें और सक्रिय करें",
      closeModal: "मॉडल बंद करें",

      unable2FA: "2FA स्थिति लोड नहीं हो सकी।",
      passwordFailed: "पासवर्ड नहीं बदला जा सका।",
      passwordSuccess: "पासवर्ड सफलतापूर्वक बदल दिया गया।",
      unableOTP: "OTP नहीं भेजा जा सका।",
      otpSent: "आपके ईमेल पर OTP भेज दिया गया है।",
      otpFailed: "OTP सत्यापन विफल रहा।",
      twoFactorSuccess: "टू-फैक्टर ऑथेंटिकेशन सफलतापूर्वक सक्रिय हो गया।",
      googleNotConfigured: "Google Client ID कॉन्फ़िगर नहीं है।",
      googleNotLoaded: "Google Sign-In लोड नहीं हुआ। कृपया पेज रिफ्रेश करें।",
      googleFailed: "Google अकाउंट लिंक नहीं हो सका।",
      googleSuccess: "Google अकाउंट सफलतापूर्वक लिंक हो गया।",
    },
  };

  const t = translations[language] || translations.english;

  const [modal, setModal] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [googleLinked, setGoogleLinked] = useState(false);
  const [securityLoaded, setSecurityLoaded] = useState(false);

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
  });

  const [otp, setOtp] = useState("");

  const token = localStorage.getItem("token");

  const authHeaders = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };

  // TRANSLATE KNOWN MESSAGES
  const translateMessage = (text) => {
    const messageMap = {
      "Unable to load 2FA status.": t.unable2FA,
      "Password change failed.": t.passwordFailed,
      "Password changed successfully.": t.passwordSuccess,
      "Unable to send OTP.": t.unableOTP,
      "OTP sent to your email.": t.otpSent,
      "OTP verification failed.": t.otpFailed,
      "Two-factor authentication enabled.": t.twoFactorSuccess,
      "Google Client ID is not configured.": t.googleNotConfigured,
      "Google Sign-In is not loaded. Please refresh the page.":
        t.googleNotLoaded,
      "Google linking failed.": t.googleFailed,
      "Google account linked successfully.": t.googleSuccess,
    };

    return messageMap[text] || text;
  };

  const showMessage = (text, type = "success") => {
    setMessage(translateMessage(text));
    setMessageType(type);
  };

  // ---------------------------------------------
  // LOAD SECURITY DATA
  // ---------------------------------------------

  useEffect(() => {
    const loadSecurityData = async () => {
      if (!token) {
        setSecurityLoaded(true);
        return;
      }

      try {
        // Load 2FA Status
        const response = await fetch(`${API_URL}/2fa/status`, {
          headers: authHeaders,
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load 2FA status.");
        }

        setTwoFactorEnabled(Boolean(data.two_factor_enabled));
      } catch (error) {
        console.error("2FA Status Error:", error);
      }

      try {
        // Load Linked Accounts
        const response = await fetch(`${API_URL}/linked-accounts`, {
          headers: authHeaders,
        });

        const data = await response.json();

        if (response.ok) {
          const accounts = data.accounts || data.linkedAccounts || [];

          setGoogleLinked(
            accounts.some((account) => account.provider === "google"),
          );
        }
      } catch (error) {
        console.error("Linked Accounts Error:", error);
      } finally {
        setSecurityLoaded(true);
      }
    };

    loadSecurityData();
  }, []);

  // ---------------------------------------------
  // CHANGE PASSWORD
  // ---------------------------------------------

  const handlePasswordChange = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/change-password`, {
        method: "POST",
        headers: authHeaders,
        body: JSON.stringify(passwordData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || t.passwordFailed);
      }

      showMessage("Password changed successfully.");

      setPasswordData({
        currentPassword: "",
        newPassword: "",
      });
    } catch (error) {
      showMessage(error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  // ---------------------------------------------
  // REQUEST 2FA OTP
  // ---------------------------------------------

  const handleEnable2FA = async () => {
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/2fa/request`, {
        method: "POST",
        headers: authHeaders,
        body: JSON.stringify({
          action: "enable_2fa",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || t.unableOTP);
      }

      setModal("otp");
      showMessage(data.message || "OTP sent to your email.");
    } catch (error) {
      showMessage(error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  // ---------------------------------------------
  // VERIFY 2FA OTP
  // ---------------------------------------------

  const handleVerifyOTP = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/2fa/verify`, {
        method: "POST",
        headers: authHeaders,
        body: JSON.stringify({
          action: "enable_2fa",
          otp,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || t.otpFailed);
      }

      setTwoFactorEnabled(Boolean(data.two_factor_enabled));

      setOtp("");
      setModal("");

      showMessage(data.message || "Two-factor authentication enabled.");
    } catch (error) {
      showMessage(error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  // ---------------------------------------------
  // GOOGLE ACCOUNT LINKING
  // ---------------------------------------------

  const handleGoogleLink = () => {
    setMessage("");

    if (!GOOGLE_CLIENT_ID) {
      showMessage("Google Client ID is not configured.", "error");
      return;
    }

    if (!window.google?.accounts?.id) {
      showMessage(
        "Google Sign-In is not loaded. Please refresh the page.",
        "error",
      );
      return;
    }

    window.google.accounts.id.initialize({
      client_id: GOOGLE_CLIENT_ID,

      callback: async (googleResponse) => {
        try {
          setLoading(true);

          const response = await fetch(`${API_URL}/google/link`, {
            method: "POST",
            headers: authHeaders,
            body: JSON.stringify({
              credential: googleResponse.credential,
            }),
          });

          const data = await response.json();

          if (!response.ok) {
            throw new Error(data.message || t.googleFailed);
          }

          setGoogleLinked(true);

          showMessage("Google account linked successfully.");
        } catch (error) {
          showMessage(error.message, "error");
        } finally {
          setLoading(false);
        }
      },
    });

    window.google.accounts.id.prompt();
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-slate-100 px-6 py-5 dark:border-slate-800">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400">
          <ShieldCheck size={22} strokeWidth={2} />
        </div>

        <div>
          <h2 className="font-bold text-slate-900 dark:text-white">
            {t.title}
          </h2>

          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            {t.description}
          </p>
        </div>
      </div>

      {/* Security Options */}
      <div className="divide-y divide-slate-100 dark:divide-slate-800">
        <SecurityRow
          icon={LockKeyhole}
          iconColor="blue"
          title={t.password}
          value="•••••••••"
          button={t.change}
          onClick={() => {
            setMessage("");
            setModal("password");
          }}
        />

        <SecurityRow
          icon={Shield}
          iconColor="emerald"
          title={t.twoFactor}
          value={
            !securityLoaded
              ? t.checkingStatus
              : twoFactorEnabled
                ? t.enabled
                : t.notEnabled
          }
          button={
            !securityLoaded
              ? t.loading
              : twoFactorEnabled
                ? t.enabled
                : t.enable
          }
          status={twoFactorEnabled ? "success" : ""}
          disabled={!securityLoaded || twoFactorEnabled || loading}
          onClick={handleEnable2FA}
        />

        <SecurityRow
          icon={Link2}
          iconColor="violet"
          title={t.linkedAccounts}
          value={`Google (${googleLinked ? t.linked : t.notLinked})`}
          button={googleLinked ? t.linked : t.link}
          status={googleLinked ? "success" : ""}
          disabled={!securityLoaded || googleLinked || loading}
          onClick={handleGoogleLink}
        />
      </div>

      {/* Global Message */}
      {message && (
        <div
          className={`mx-6 mb-5 mt-4 flex items-start gap-2 rounded-xl border px-4 py-3 text-sm ${
            messageType === "error"
              ? "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-400"
              : "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-400"
          }`}
        >
          {messageType === "error" ? (
            <AlertCircle size={17} className="mt-0.5 shrink-0" />
          ) : (
            <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
          )}

          <span>{message}</span>
        </div>
      )}

      {/* Password Modal */}
      {modal === "password" && (
        <Modal
          title={t.changePassword}
          onClose={() => setModal("")}
          closeLabel={t.closeModal}
        >
          <form onSubmit={handlePasswordChange} className="space-y-4">
            <input
              type="password"
              required
              placeholder={t.currentPassword}
              value={passwordData.currentPassword}
              onChange={(e) =>
                setPasswordData({
                  ...passwordData,
                  currentPassword: e.target.value,
                })
              }
              className="w-full rounded-xl border border-slate-300 bg-transparent px-4 py-3 text-sm outline-none transition focus:border-emerald-500 dark:border-slate-700 dark:text-white"
            />

            <input
              type="password"
              required
              minLength={8}
              placeholder={t.newPassword}
              value={passwordData.newPassword}
              onChange={(e) =>
                setPasswordData({
                  ...passwordData,
                  newPassword: e.target.value,
                })
              }
              className="w-full rounded-xl border border-slate-300 bg-transparent px-4 py-3 text-sm outline-none transition focus:border-emerald-500 dark:border-slate-700 dark:text-white"
            />

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 font-medium text-white transition hover:bg-emerald-700 disabled:opacity-50"
            >
              {loading && <LoaderCircle size={17} className="animate-spin" />}

              {loading ? t.updating : t.updatePassword}
            </button>
          </form>
        </Modal>
      )}

      {/* 2FA OTP Modal */}
      {modal === "otp" && (
        <Modal
          title={t.verifyEmailOTP}
          onClose={() => setModal("")}
          closeLabel={t.closeModal}
        >
          <form onSubmit={handleVerifyOTP} className="space-y-4">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {t.otpDescription}
            </p>

            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              required
              pattern="[0-9]{6}"
              placeholder={t.enterOTP}
              value={otp}
              onChange={(e) =>
                setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
              }
              className="w-full rounded-xl border border-slate-300 bg-transparent px-4 py-3 text-center text-xl tracking-[0.4em] outline-none transition focus:border-emerald-500 dark:border-slate-700 dark:text-white"
            />

            <button
              type="submit"
              disabled={loading || otp.length !== 6}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 font-medium text-white transition hover:bg-emerald-700 disabled:opacity-50"
            >
              {loading && <LoaderCircle size={17} className="animate-spin" />}

              {loading ? t.verifying : t.verifyEnable}
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}

// ---------------------------------------------
// SECURITY ROW COMPONENT
// ---------------------------------------------

function SecurityRow({
  icon: Icon,
  iconColor,
  title,
  value,
  button,
  onClick,
  disabled,
  status,
}) {
  const colors = {
    blue: "bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400",

    emerald:
      "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400",

    violet:
      "bg-violet-50 text-violet-600 dark:bg-violet-950/40 dark:text-violet-400",
  };

  return (
    <div className="flex flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${colors[iconColor]}`}
        >
          <Icon size={20} strokeWidth={1.9} />
        </div>

        <div>
          <p className="font-medium text-slate-800 dark:text-slate-200">
            {title}
          </p>

          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            {value}
          </p>
        </div>
      </div>

      <button
        type="button"
        disabled={disabled}
        onClick={onClick}
        className={`rounded-xl border px-4 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-60 ${
          status === "success"
            ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-400"
            : "border-slate-200 text-slate-700 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-emerald-950/30"
        }`}
      >
        {button}
      </button>
    </div>
  );
}

// ---------------------------------------------
// REUSABLE MODAL
// ---------------------------------------------

function Modal({ title, onClose, closeLabel, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            {title}
          </h3>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-950/30"
            aria-label={closeLabel}
          >
            <X size={19} />
          </button>
        </div>

        {children}
      </div>
    </div>
  );
}

export default AccountSecurity;
