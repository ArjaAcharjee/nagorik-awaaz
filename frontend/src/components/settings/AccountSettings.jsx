import { useCallback, useEffect, useState } from "react";
import {
  ShieldCheck,
  KeyRound,
  Link2,
  Download,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
  Unlink,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

const API = "http://localhost:5000/api";

function AccountSettings() {
  const { language } = useLanguage();

  const translations = {
    english: {
      title: "Account Settings",
      description: "Manage your account related settings.",
      loading: "Loading account settings...",
      somethingWrong: "Something went wrong.",
      password: "Change Password",
      passwordDescription: "Update your password regularly",
      currentPassword: "Current password",
      newPassword: "New password",
      confirmPassword: "Confirm new password",
      updatePassword: "Update Password",
      updatingPassword: "Updating...",
      fillPassword: "Please fill in all password fields.",
      passwordLength: "New password must be at least 8 characters.",
      passwordMismatch: "New passwords do not match.",
      passwordSuccess: "Password updated successfully.",
      twoFactor: "Two-Factor Authentication",
      twoFactorDescription: "Add an extra layer of security",
      enabled: "Enabled",
      disabled: "Disabled",
      enable: "Enable",
      disable: "Disable",
      pleaseWait: "Please wait...",
      enterOtp: "Enter OTP",
      otpInstruction: "Enter the OTP sent to your registered email to",
      enableWord: "enable",
      disableWord: "disable",
      otpRequired: "Please enter the OTP.",
      verifying: "Verifying...",
      verifyOtp: "Verify OTP",
      cancel: "Cancel",
      otpSent: "OTP sent. Please verify it.",
      twoFactorUpdated: "Two-factor authentication updated.",
      linkedAccounts: "Linked Accounts",
      linked: "Linked",
      notLinked: "Not linked",
      link: "Link",
      unlink: "Unlink",
      googleLinked: "Google account linked successfully.",
      googleUnlinked: "Google account unlinked successfully.",
      googleClientMissing:
        "Google Client ID is not configured. Add VITE_GOOGLE_CLIENT_ID to your frontend .env file.",
      googleNotReady:
        "Google Sign-In is not ready. Please refresh the page and try again.",
      downloadData: "Download My Data",
      downloadDescription:
        "Get a copy of your account, reports and preferences",
      downloadSuccess: "Your account data has been downloaded.",
      downloadFailed: "Data download failed:",
    },

    bengali: {
      title: "অ্যাকাউন্ট সেটিংস",
      description: "আপনার অ্যাকাউন্ট সম্পর্কিত সেটিংস পরিচালনা করুন।",
      loading: "অ্যাকাউন্ট সেটিংস লোড হচ্ছে...",
      somethingWrong: "কিছু একটা সমস্যা হয়েছে।",
      password: "পাসওয়ার্ড পরিবর্তন করুন",
      passwordDescription: "নিয়মিত আপনার পাসওয়ার্ড আপডেট করুন",
      currentPassword: "বর্তমান পাসওয়ার্ড",
      newPassword: "নতুন পাসওয়ার্ড",
      confirmPassword: "নতুন পাসওয়ার্ড নিশ্চিত করুন",
      updatePassword: "পাসওয়ার্ড আপডেট করুন",
      updatingPassword: "আপডেট হচ্ছে...",
      fillPassword: "অনুগ্রহ করে পাসওয়ার্ডের সব ঘর পূরণ করুন।",
      passwordLength: "নতুন পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে।",
      passwordMismatch: "নতুন পাসওয়ার্ড দুটি মিলছে না।",
      passwordSuccess: "পাসওয়ার্ড সফলভাবে আপডেট হয়েছে।",
      twoFactor: "টু-ফ্যাক্টর অথেন্টিকেশন",
      twoFactorDescription: "নিরাপত্তার অতিরিক্ত স্তর যোগ করুন",
      enabled: "সক্রিয়",
      disabled: "নিষ্ক্রিয়",
      enable: "চালু করুন",
      disable: "বন্ধ করুন",
      pleaseWait: "অনুগ্রহ করে অপেক্ষা করুন...",
      enterOtp: "OTP লিখুন",
      otpInstruction: "আপনার নিবন্ধিত ইমেলে পাঠানো OTP লিখুন, এটি",
      enableWord: "চালু",
      disableWord: "বন্ধ",
      otpRequired: "অনুগ্রহ করে OTP লিখুন।",
      verifying: "যাচাই করা হচ্ছে...",
      verifyOtp: "OTP যাচাই করুন",
      cancel: "বাতিল করুন",
      otpSent: "OTP পাঠানো হয়েছে। অনুগ্রহ করে যাচাই করুন।",
      twoFactorUpdated: "টু-ফ্যাক্টর অথেন্টিকেশন আপডেট হয়েছে।",
      linkedAccounts: "সংযুক্ত অ্যাকাউন্ট",
      linked: "সংযুক্ত",
      notLinked: "সংযুক্ত নয়",
      link: "সংযুক্ত করুন",
      unlink: "সংযোগ বিচ্ছিন্ন করুন",
      googleLinked: "Google অ্যাকাউন্ট সফলভাবে সংযুক্ত হয়েছে।",
      googleUnlinked: "Google অ্যাকাউন্টের সংযোগ বিচ্ছিন্ন হয়েছে।",
      googleClientMissing:
        "Google Client ID সেট করা নেই। Frontend .env ফাইলে VITE_GOOGLE_CLIENT_ID যোগ করুন।",
      googleNotReady:
        "Google Sign-In প্রস্তুত নয়। পেজটি রিফ্রেশ করে আবার চেষ্টা করুন।",
      downloadData: "আমার ডেটা ডাউনলোড করুন",
      downloadDescription:
        "আপনার অ্যাকাউন্ট, রিপোর্ট এবং পছন্দসমূহের একটি কপি ডাউনলোড করুন",
      downloadSuccess: "আপনার অ্যাকাউন্টের ডেটা ডাউনলোড হয়েছে।",
      downloadFailed: "ডেটা ডাউনলোড ব্যর্থ হয়েছে:",
    },

    hindi: {
      title: "अकाउंट सेटिंग्स",
      description: "अपने अकाउंट से संबंधित सेटिंग्स प्रबंधित करें।",
      loading: "अकाउंट सेटिंग्स लोड हो रही हैं...",
      somethingWrong: "कुछ गलत हो गया।",
      password: "पासवर्ड बदलें",
      passwordDescription: "अपना पासवर्ड नियमित रूप से अपडेट करें",
      currentPassword: "वर्तमान पासवर्ड",
      newPassword: "नया पासवर्ड",
      confirmPassword: "नए पासवर्ड की पुष्टि करें",
      updatePassword: "पासवर्ड अपडेट करें",
      updatingPassword: "अपडेट हो रहा है...",
      fillPassword: "कृपया पासवर्ड के सभी फ़ील्ड भरें।",
      passwordLength: "नया पासवर्ड कम से कम 8 अक्षरों का होना चाहिए।",
      passwordMismatch: "दोनों नए पासवर्ड मेल नहीं खाते।",
      passwordSuccess: "पासवर्ड सफलतापूर्वक अपडेट हो गया।",
      twoFactor: "टू-फैक्टर ऑथेंटिकेशन",
      twoFactorDescription: "सुरक्षा की एक अतिरिक्त परत जोड़ें",
      enabled: "सक्रिय",
      disabled: "निष्क्रिय",
      enable: "चालू करें",
      disable: "बंद करें",
      pleaseWait: "कृपया प्रतीक्षा करें...",
      enterOtp: "OTP दर्ज करें",
      otpInstruction: "अपने पंजीकृत ईमेल पर भेजा गया OTP दर्ज करें, इसे",
      enableWord: "चालू",
      disableWord: "बंद",
      otpRequired: "कृपया OTP दर्ज करें।",
      verifying: "सत्यापित हो रहा है...",
      verifyOtp: "OTP सत्यापित करें",
      cancel: "रद्द करें",
      otpSent: "OTP भेज दिया गया है। कृपया सत्यापित करें।",
      twoFactorUpdated: "टू-फैक्टर ऑथेंटिकेशन अपडेट हो गया।",
      linkedAccounts: "लिंक किए गए अकाउंट",
      linked: "लिंक है",
      notLinked: "लिंक नहीं है",
      link: "लिंक करें",
      unlink: "अनलिंक करें",
      googleLinked: "Google अकाउंट सफलतापूर्वक लिंक हो गया।",
      googleUnlinked: "Google अकाउंट सफलतापूर्वक अनलिंक हो गया।",
      googleClientMissing:
        "Google Client ID कॉन्फ़िगर नहीं है। Frontend .env फ़ाइल में VITE_GOOGLE_CLIENT_ID जोड़ें।",
      googleNotReady:
        "Google Sign-In तैयार नहीं है। पेज को रिफ्रेश करके फिर कोशिश करें।",
      downloadData: "मेरा डेटा डाउनलोड करें",
      downloadDescription:
        "अपने अकाउंट, रिपोर्ट और प्राथमिकताओं की एक कॉपी प्राप्त करें",
      downloadSuccess: "आपके अकाउंट का डेटा डाउनलोड हो गया है।",
      downloadFailed: "डेटा डाउनलोड विफल हुआ:",
    },
  };

  const t = translations[language] || translations.english;

  const token = localStorage.getItem("token");

  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [password, setPassword] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [twoFactor, setTwoFactor] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpAction, setOtpAction] = useState("");
  const [googleLinked, setGoogleLinked] = useState(false);
  const [googleEmail, setGoogleEmail] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");

  const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

  const showMessage = (text, type = "success") => {
    setMessage(text);
    setMessageType(type);
  };

  const request = useCallback(
    async (url, options = {}) => {
      const response = await fetch(`${API}${url}`, {
        ...options,
        headers: {
          Authorization: `Bearer ${token}`,
          ...(options.body ? { "Content-Type": "application/json" } : {}),
          ...options.headers,
        },
      });

      const data = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error(data.message || t.somethingWrong);
      }

      return data;
    },
    [token, t.somethingWrong],
  );

  // Load 2FA status and linked Google account status
  const loadAccountDetails = useCallback(async () => {
    try {
      setLoading(true);

      const [securityData, linkedData] = await Promise.all([
        request("/security/2fa/status"),
        request("/security/linked-accounts"),
      ]);

      setTwoFactor(Boolean(securityData.two_factor_enabled));

      const accounts = Array.isArray(linkedData.accounts)
        ? linkedData.accounts
        : [];

      const googleAccount = accounts.find((account) => {
        const provider =
          typeof account === "string"
            ? account
            : account.provider || account.name || "";

        return provider.toLowerCase().includes("google");
      });

      setGoogleLinked(Boolean(googleAccount));

      if (googleAccount && typeof googleAccount === "object") {
        setGoogleEmail(googleAccount.email || "");
      } else {
        setGoogleEmail("");
      }
    } catch (error) {
      showMessage(error.message, "error");
    } finally {
      setLoading(false);
    }
  }, [request]);

  useEffect(() => {
    loadAccountDetails();
  }, [loadAccountDetails]);

  // Change Password
  const handlePasswordChange = async () => {
    setMessage("");

    const { currentPassword, newPassword, confirmPassword } = password;

    if (!currentPassword || !newPassword || !confirmPassword) {
      return showMessage(t.fillPassword, "error");
    }

    if (newPassword.length < 8) {
      return showMessage(t.passwordLength, "error");
    }

    if (newPassword !== confirmPassword) {
      return showMessage(t.passwordMismatch, "error");
    }

    try {
      setSaving("password");

      const data = await request("/security/change-password", {
        method: "POST",
        body: JSON.stringify({ currentPassword, newPassword }),
      });

      showMessage(data.message || t.passwordSuccess);

      setPassword({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      setShowPasswordForm(false);
    } catch (error) {
      showMessage(error.message, "error");
    } finally {
      setSaving("");
    }
  };

  // Request 2FA OTP
  const handleTwoFactorRequest = async () => {
    const action = twoFactor ? "disable_2fa" : "enable_2fa";

    try {
      setSaving("2fa");

      const data = await request("/security/2fa/request", {
        method: "POST",
        body: JSON.stringify({ action }),
      });

      setOtpAction(action);
      setOtp("");
      showMessage(data.message || t.otpSent);
    } catch (error) {
      showMessage(error.message, "error");
    } finally {
      setSaving("");
    }
  };

  // Verify 2FA OTP
  const handleTwoFactorVerify = async () => {
    if (!otp.trim()) {
      return showMessage(t.otpRequired, "error");
    }

    try {
      setSaving("verify-2fa");

      const data = await request("/security/2fa/verify", {
        method: "POST",
        body: JSON.stringify({ action: otpAction, otp: otp.trim() }),
      });

      setTwoFactor(Boolean(data.two_factor_enabled));
      setOtp("");
      setOtpAction("");
      showMessage(data.message || t.twoFactorUpdated);
    } catch (error) {
      showMessage(error.message, "error");
    } finally {
      setSaving("");
    }
  };

  // Google account linking
  const handleGoogleCredential = async (credential) => {
    try {
      setSaving("google");

      const data = await request("/security/google/link", {
        method: "POST",
        body: JSON.stringify({ credential }),
      });

      setGoogleLinked(true);
      setGoogleEmail(data.email || "");
      showMessage(data.message || t.googleLinked);
    } catch (error) {
      showMessage(error.message, "error");
    } finally {
      setSaving("");
    }
  };

  const handleGoogleLink = () => {
    if (!googleClientId) {
      return showMessage(t.googleClientMissing, "error");
    }

    if (!window.google?.accounts?.id) {
      return showMessage(t.googleNotReady, "error");
    }

    window.google.accounts.id.initialize({
      client_id: googleClientId,
      callback: (response) => {
        if (response.credential) {
          handleGoogleCredential(response.credential);
        }
      },
    });

    const container = document.getElementById("google-link-button");

    if (container) {
      container.innerHTML = "";
      window.google.accounts.id.renderButton(container, {
        theme: "outline",
        size: "large",
        text: "continue_with",
      });
    }
  };

  // Load Google Identity Services
  useEffect(() => {
    if (!googleClientId) return;

    if (
      document.querySelector(
        'script[src="https://accounts.google.com/gsi/client"]',
      )
    )
      return;

    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);
  }, [googleClientId]);

  const handleGoogleUnlink = async () => {
    try {
      setSaving("google");

      const data = await request("/security/google/unlink", {
        method: "DELETE",
      });

      setGoogleLinked(false);
      setGoogleEmail("");
      showMessage(data.message || t.googleUnlinked);
    } catch (error) {
      showMessage(error.message, "error");
    } finally {
      setSaving("");
    }
  };

  // Download actual account data from backend APIs
  const handleDownloadData = async () => {
    try {
      setSaving("download");

      const [profile, reports, preferences, twoFactorStatus, linkedAccounts] =
        await Promise.all([
          request("/profile"),
          request("/reports/my-reports"),
          request("/preferences"),
          request("/security/2fa/status"),
          request("/security/linked-accounts"),
        ]);

      const exportData = {
        exportedAt: new Date().toISOString(),
        profile,
        reports,
        preferences,
        security: {
          twoFactorEnabled: Boolean(twoFactorStatus.two_factor_enabled),
          linkedAccounts: linkedAccounts.accounts || [],
        },
      };

      const blob = new Blob([JSON.stringify(exportData, null, 2)], {
        type: "application/json",
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = "nagorik-awaaz-my-data.json";
      document.body.appendChild(link);
      link.click();
      link.remove();

      URL.revokeObjectURL(url);

      showMessage(t.downloadSuccess);
    } catch (error) {
      showMessage(`${t.downloadFailed} ${error.message}`, "error");
    } finally {
      setSaving("");
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center gap-3 border-b border-slate-100 px-6 py-5 dark:border-slate-800">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
          <ShieldCheck size={22} />
        </div>

        <div>
          <h2 className="font-bold text-slate-900 dark:text-white">
            {t.title}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {t.description}
          </p>
        </div>
      </div>

      {message && (
        <div
          className={`mx-6 mt-5 flex items-start gap-2 rounded-xl p-3 text-sm ${
            messageType === "error"
              ? "bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-300"
              : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300"
          }`}
        >
          {messageType === "error" ? (
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
          ) : (
            <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
          )}
          <span>{message}</span>
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center gap-2 p-10 text-sm text-slate-500">
          <LoaderCircle className="animate-spin" size={18} />
          {t.loading}
        </div>
      ) : (
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {/* Change Password */}
          <div>
            <button
              type="button"
              onClick={() => {
                setShowPasswordForm((previous) => !previous);
                setMessage("");
              }}
              className="flex w-full items-center gap-4 px-6 py-5 text-left transition hover:bg-slate-50 dark:hover:bg-slate-800/60"
            >
              <KeyRound size={21} className="text-slate-500" />
              <span className="min-w-0 flex-1">
                <span className="block font-semibold text-slate-800 dark:text-slate-200">
                  {t.password}
                </span>
                <span className="block text-sm text-slate-500 dark:text-slate-400">
                  {t.passwordDescription}
                </span>
              </span>
              <span className="text-slate-400">
                {showPasswordForm ? "⌃" : "›"}
              </span>
            </button>

            {showPasswordForm && (
              <div className="space-y-3 bg-slate-50 px-6 py-5 dark:bg-slate-950/40">
                <input
                  type="password"
                  placeholder={t.currentPassword}
                  autoComplete="current-password"
                  value={password.currentPassword}
                  onChange={(e) =>
                    setPassword({
                      ...password,
                      currentPassword: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />

                <input
                  type="password"
                  placeholder={t.newPassword}
                  autoComplete="new-password"
                  value={password.newPassword}
                  onChange={(e) =>
                    setPassword({
                      ...password,
                      newPassword: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />

                <input
                  type="password"
                  placeholder={t.confirmPassword}
                  autoComplete="new-password"
                  value={password.confirmPassword}
                  onChange={(e) =>
                    setPassword({
                      ...password,
                      confirmPassword: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />

                <button
                  type="button"
                  onClick={handlePasswordChange}
                  disabled={saving === "password"}
                  className="flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-60"
                >
                  {saving === "password" && (
                    <LoaderCircle size={16} className="animate-spin" />
                  )}
                  {t.updatePassword}
                </button>
              </div>
            )}
          </div>

          {/* Two Factor Authentication */}
          <div className="px-6 py-5">
            <div className="flex items-center gap-4">
              <ShieldCheck size={22} className="text-slate-500" />

              <div className="min-w-0 flex-1">
                <p className="font-semibold text-slate-800 dark:text-slate-200">
                  {t.twoFactor}
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {t.twoFactorDescription}
                </p>
                <p
                  className={`mt-1 text-xs font-semibold ${
                    twoFactor ? "text-emerald-600" : "text-slate-400"
                  }`}
                >
                  {twoFactor ? t.enabled : t.disabled}
                </p>
              </div>

              {!otpAction && (
                <button
                  type="button"
                  onClick={handleTwoFactorRequest}
                  disabled={saving === "2fa"}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  {saving === "2fa"
                    ? t.pleaseWait
                    : twoFactor
                      ? t.disable
                      : t.enable}
                </button>
              )}
            </div>

            {otpAction && (
              <div className="mt-4 space-y-3 rounded-xl bg-slate-50 p-4 dark:bg-slate-950/40">
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {t.otpInstruction}{" "}
                  {otpAction === "enable_2fa" ? t.enableWord : t.disableWord}{" "}
                  2FA.
                </p>

                <input
                  type="text"
                  inputMode="numeric"
                  placeholder={t.enterOtp}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-emerald-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleTwoFactorVerify}
                    disabled={saving === "verify-2fa"}
                    className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
                  >
                    {saving === "verify-2fa" ? t.verifying : t.verifyOtp}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setOtpAction("");
                      setOtp("");
                    }}
                    className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-300"
                  >
                    {t.cancel}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Linked Accounts */}
          <div className="px-6 py-5">
            <div className="flex items-center gap-4">
              <Link2 size={22} className="text-slate-500" />

              <div className="min-w-0 flex-1">
                <p className="font-semibold text-slate-800 dark:text-slate-200">
                  {t.linkedAccounts}
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Google ({googleLinked ? t.linked : t.notLinked})
                </p>
                {googleEmail && (
                  <p className="mt-1 text-xs text-slate-500">{googleEmail}</p>
                )}
              </div>

              {googleLinked ? (
                <button
                  type="button"
                  onClick={handleGoogleUnlink}
                  disabled={saving === "google"}
                  className="flex items-center gap-1 rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-60 dark:border-red-900"
                >
                  <Unlink size={15} />
                  {t.unlink}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleGoogleLink}
                  disabled={saving === "google"}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60 dark:border-slate-700 dark:text-slate-200"
                >
                  {t.link}
                </button>
              )}
            </div>

            {!googleLinked && googleClientId && (
              <div id="google-link-button" className="mt-4" />
            )}
          </div>

          {/* Download Data */}
          <button
            type="button"
            onClick={handleDownloadData}
            disabled={saving === "download"}
            className="flex w-full items-center gap-4 px-6 py-5 text-left transition hover:bg-slate-50 disabled:opacity-60 dark:hover:bg-slate-800"
          >
            {saving === "download" ? (
              <LoaderCircle size={22} className="animate-spin text-slate-500" />
            ) : (
              <Download size={22} className="text-slate-500" />
            )}

            <span className="min-w-0 flex-1">
              <span className="block font-semibold text-slate-800 dark:text-slate-200">
                {t.downloadData}
              </span>
              <span className="block text-sm text-slate-500 dark:text-slate-400">
                {t.downloadDescription}
              </span>
            </span>

            <span className="text-slate-400">›</span>
          </button>
        </div>
      )}
    </div>
  );
}

export default AccountSettings;
