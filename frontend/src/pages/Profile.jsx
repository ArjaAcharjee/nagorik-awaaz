import { useEffect, useRef, useState } from "react";
import { Check, X, Home, ChevronRight, Leaf } from "lucide-react";

import Sidebar from "../components/Sidebar";
import DashboardHeader from "../components/dashboard/DashboardHeader";

import ProfileCard from "../components/profile/ProfileCard";
import PersonalInformation from "../components/profile/PersonalInformation";
import AccountSecurity from "../components/profile/AccountSecurity";
import ProfileStats from "../components/profile/ProfileStats";
import RecentActivity from "../components/profile/RecentActivity";
import Preferences from "../components/profile/Preferences";

import { useLanguage } from "../context/LanguageContext";

const API_URL = "http://localhost:5000/api/profile";

function Profile() {
  const { language } = useLanguage();

  const translations = {
    english: {
      profile: "Profile",
      myProfile: "My Profile",
      description: "Manage your personal information and account settings.",
      quote: (
        <>
          “A better city begins
          <br />
          with an active citizen.”
        </>
      ),
      citizensToday: "Citizens Today",
      cleanerTomorrow: "Cleaner Tomorrow",
      footerQuote: "A Cleaner, Safer, Stronger Kolkata",
      closeNotification: "Close notification",
      toastMessages: {
        "Please login again.": "Please login again.",
        "Failed to load profile.": "Failed to load profile.",
      },
    },

    bengali: {
      profile: "প্রোফাইল",
      myProfile: "আমার প্রোফাইল",
      description: "আপনার ব্যক্তিগত তথ্য এবং অ্যাকাউন্ট সেটিংস পরিচালনা করুন।",
      quote: (
        <>
          “একটি উন্নত শহরের শুরু
          <br />
          একজন সক্রিয় নাগরিকের হাত ধরে।”
        </>
      ),
      citizensToday: "আজকের নাগরিক",
      cleanerTomorrow: "আগামীর পরিচ্ছন্ন শহর",
      footerQuote: "পরিচ্ছন্ন, নিরাপদ ও উন্নত কলকাতা",
      closeNotification: "নোটিফিকেশন বন্ধ করুন",
      toastMessages: {
        "Please login again.": "অনুগ্রহ করে আবার লগইন করুন।",
        "Failed to load profile.": "প্রোফাইল লোড করা যায়নি।",
      },
    },

    hindi: {
      profile: "प्रोफ़ाइल",
      myProfile: "मेरी प्रोफ़ाइल",
      description: "अपनी व्यक्तिगत जानकारी और अकाउंट सेटिंग्स प्रबंधित करें।",
      quote: (
        <>
          “एक बेहतर शहर की शुरुआत
          <br />
          एक सक्रिय नागरिक से होती है।”
        </>
      ),
      citizensToday: "आज के नागरिक",
      cleanerTomorrow: "स्वच्छ कल",
      footerQuote: "स्वच्छ, सुरक्षित और मजबूत कोलकाता",
      closeNotification: "नोटिफिकेशन बंद करें",
      toastMessages: {
        "Please login again.": "कृपया फिर से लॉगिन करें।",
        "Failed to load profile.": "प्रोफ़ाइल लोड नहीं हो सकी।",
      },
    },
  };

  const t = translations[language] || translations.english;

  const [profile, setProfile] = useState(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const toastTimer = useRef(null);

  // GLOBAL TOAST
  const showToast = (message, type = "success") => {
    setToast({ message, type });

    if (toastTimer.current) {
      clearTimeout(toastTimer.current);
    }

    toastTimer.current = setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  // FETCH PROFILE ONCE
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          throw new Error("Please login again.");
        }

        const response = await fetch(API_URL, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load profile.");
        }

        setProfile(data.profile);
      } catch (error) {
        showToast(error.message, "error");
      } finally {
        setProfileLoading(false);
      }
    };

    fetchProfile();

    return () => {
      if (toastTimer.current) {
        clearTimeout(toastTimer.current);
      }
    };
  }, []);

  // UPDATE SHARED PROFILE DATA
  const updateProfile = (updatedData) => {
    setProfile((prev) => ({
      ...prev,
      ...updatedData,
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* GLOBAL TOAST */}
      {toast && (
        <div className="fixed right-5 top-5 z-[100] w-[calc(100%-40px)] max-w-sm">
          <div
            className={`flex items-center gap-3 rounded-xl border px-4 py-3 shadow-lg ${
              toast.type === "error"
                ? "border-red-200 bg-white text-red-700 dark:border-red-900 dark:bg-slate-900 dark:text-red-400"
                : "border-emerald-200 bg-white text-emerald-700 dark:border-emerald-900 dark:bg-slate-900 dark:text-emerald-400"
            }`}
          >
            <span className="shrink-0">
              {toast.type === "error" ? (
                <X size={18} strokeWidth={2.5} />
              ) : (
                <Check size={18} strokeWidth={2.5} />
              )}
            </span>

            <p className="flex-1 text-sm font-medium">
              {t.toastMessages[toast.message] || toast.message}
            </p>

            <button
              type="button"
              onClick={() => setToast(null)}
              className="rounded-md p-1 opacity-60 transition hover:bg-slate-100 hover:opacity-100 dark:hover:bg-slate-800"
              aria-label={t.closeNotification}
            >
              <X size={17} />
            </button>
          </div>
        </div>
      )}

      <div className="flex min-h-screen">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="min-w-0 flex-1 px-4 pb-6 pt-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[1500px] space-y-6">
            <DashboardHeader />

            {/* Page Heading */}
            <section>
              {/* Breadcrumb */}
              <div className="mb-3 flex items-center gap-2 text-sm">
                <Home
                  size={16}
                  strokeWidth={2}
                  className="text-slate-500 dark:text-slate-400"
                />

                <ChevronRight size={16} className="text-slate-400" />

                <span className="font-medium text-emerald-600">
                  {t.profile}
                </span>
              </div>

              <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                    {t.myProfile}
                  </h1>

                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    {t.description}
                  </p>
                </div>

                {/* Inspirational Quote */}
                <div className="hidden rounded-2xl bg-emerald-50 px-6 py-4 text-emerald-800 shadow-sm dark:bg-emerald-950/30 dark:text-emerald-200 lg:block">
                  <p className="max-w-[300px] text-sm font-medium italic">
                    {t.quote}
                  </p>
                </div>
              </div>

              {/* Main Profile Layout */}
              <div className="grid gap-6 xl:grid-cols-[1.05fr_1fr]">
                {/* LEFT COLUMN */}
                <div className="space-y-6">
                  <ProfileCard
                    profile={profile}
                    loading={profileLoading}
                    onProfileUpdated={updateProfile}
                    showToast={showToast}
                  />

                  <PersonalInformation
                    profile={profile}
                    loading={profileLoading}
                    onProfileUpdated={updateProfile}
                    showToast={showToast}
                  />

                  <AccountSecurity />
                </div>

                {/* RIGHT COLUMN */}
                <div className="space-y-6">
                  <ProfileStats />

                  <RecentActivity />

                  <Preferences />
                </div>
              </div>
            </section>

            {/* Footer */}
            <footer className="flex flex-col gap-3 border-t border-slate-200 pt-5 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-1">
                <span className="flex items-center gap-2 font-bold text-slate-800 dark:text-white">
                  <Leaf
                    size={18}
                    strokeWidth={2}
                    className="text-emerald-600"
                  />
                  Nagorik Awaaz
                </span>

                <span className="mx-2">|</span>

                <span>{t.citizensToday}</span>

                <span className="mx-1">•</span>

                <span>{t.cleanerTomorrow}</span>
              </div>

              <p className="italic">
                {t.footerQuote}
                <Leaf
                  size={14}
                  className="ml-1 inline-block text-emerald-600"
                />
              </p>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Profile;
