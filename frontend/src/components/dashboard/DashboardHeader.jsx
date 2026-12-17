import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, ChevronDown, UserRound, Settings, LogOut } from "lucide-react";

import heroBg from "../../assets/hero-bg.png";
import { useLanguage } from "../../context/LanguageContext.jsx";

function DashboardHeader() {
  const navigate = useNavigate();

  const { language } = useLanguage();

  const [showMenu, setShowMenu] = useState(false);

  // Get logged-in user from localStorage
  const [user] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user")) || {};
    } catch {
      return {};
    }
  });

  const fullName = user.name?.trim() || "User";
  const firstName = fullName.split(/\s+/)[0];
  const avatarLetter = firstName.charAt(0).toUpperCase();

  const menuRef = useRef(null);

  /* =====================================================
     TRANSLATIONS
  ====================================================== */

  const translations = {
    english: {
      heading: "A Cleaner, Safer, Better Tomorrow",
      report: "Report",
      resolve: "Resolve",
      build: "Build Together",
      notifications: "Notifications",
      openNotifications: "Open notifications",
      hello: "Hello",
      citizen: "Citizen",
      profile: "Profile",
      settings: "Settings",
      logout: "Logout",
      confirmLogout: "Are you sure you want to logout?",
    },

    bengali: {
      heading: "পরিচ্ছন্ন, নিরাপদ ও সুন্দর আগামীকাল",
      report: "রিপোর্ট",
      resolve: "সমাধান",
      build: "একসাথে গড়ি",
      notifications: "বিজ্ঞপ্তি",
      openNotifications: "বিজ্ঞপ্তি খুলুন",
      hello: "স্বাগতম",
      citizen: "নাগরিক",
      profile: "প্রোফাইল",
      settings: "সেটিংস",
      logout: "লগআউট",
      confirmLogout: "তুমি কি নিশ্চিত যে লগআউট করতে চাও?",
    },

    hindi: {
      heading: "स्वच्छ, सुरक्षित और बेहतर कल",
      report: "रिपोर्ट",
      resolve: "समाधान",
      build: "मिलकर निर्माण करें",
      notifications: "सूचनाएं",
      openNotifications: "सूचनाएं खोलें",
      hello: "नमस्ते",
      citizen: "नागरिक",
      profile: "प्रोफ़ाइल",
      settings: "सेटिंग्स",
      logout: "लॉगआउट",
      confirmLogout: "क्या आप लॉगआउट करना चाहते हैं?",
    },
  };

  const words = translations[language] || translations.english;

  /* =====================================================
     CLOSE DROPDOWN WHEN CLICKING OUTSIDE
  ====================================================== */

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowMenu(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  /* =====================================================
     NOTIFICATIONS
  ====================================================== */

  const handleNotifications = () => {
    navigate("/notifications");
  };

  /* =====================================================
     PROFILE
  ====================================================== */

  const handleProfile = () => {
    setShowMenu(false);
    navigate("/profile");
  };

  /* =====================================================
     SETTINGS
  ====================================================== */

  const handleSettings = () => {
    setShowMenu(false);
    navigate("/settings");
  };

  /* =====================================================
     LOGOUT
  ====================================================== */

  const handleLogout = () => {
    setShowMenu(false);

    const confirmLogout = window.confirm(words.confirmLogout);

    if (confirmLogout) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      navigate("/login", { replace: true });
    }
  };

  return (
    <header className="relative overflow-visible rounded-2xl bg-white shadow-sm dark:bg-slate-900">
      {/* =================================================
          BACKGROUND
      ================================================== */}

      <div
        className="absolute inset-0 overflow-hidden rounded-2xl"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Soft Overlay */}
      <div className="absolute inset-0 rounded-2xl bg-white/30 dark:bg-slate-900/70" />

      {/* =================================================
          CONTENT
      ================================================== */}

      <div className="relative flex min-h-[118px] items-center justify-between gap-6 px-5 py-4 sm:px-8">
        {/* =================================================
            LEFT
        ================================================== */}

        <div className="min-w-0">
          <h1 className="text-2xl font-bold leading-tight text-emerald-900 dark:text-white sm:text-3xl lg:text-4xl">
            {words.heading}
          </h1>

          <p className="mt-2 text-sm font-medium text-emerald-700 dark:text-emerald-300 sm:text-base">
            {words.report}

            <span className="mx-3">•</span>

            {words.resolve}

            <span className="mx-3">•</span>

            {words.build}
          </p>
        </div>

        {/* =================================================
            RIGHT
        ================================================== */}

        <div className="flex shrink-0 items-center gap-3">
          {/* =================================================
              NOTIFICATION BUTTON
          ================================================== */}

          <button
            type="button"
            onClick={handleNotifications}
            className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200 bg-white/90 text-slate-700 shadow-sm transition hover:bg-white hover:shadow-md active:scale-95 dark:border-slate-700 dark:bg-slate-800/90 dark:text-white dark:hover:bg-slate-800"
            aria-label={words.openNotifications}
            title={words.notifications}
          >
            <Bell size={24} strokeWidth={1.8} />

            <span className="absolute right-1 top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[11px] font-bold text-white">
              3
            </span>
          </button>

          {/* =================================================
              USER MENU
          ================================================== */}

          <div ref={menuRef} className="relative">
            {/* User Button */}

            <button
              type="button"
              onClick={() => setShowMenu((prev) => !prev)}
              className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/90 px-3 py-2.5 shadow-sm transition hover:bg-white hover:shadow-md active:scale-[0.98] dark:border-slate-700 dark:bg-slate-800/90 dark:hover:bg-slate-800"
              aria-expanded={showMenu}
              aria-haspopup="menu"
            >
              {/* Avatar */}

              <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300">
                <span className="text-lg font-bold">{avatarLetter}</span>
              </div>

              {/* User Info */}

              <div className="hidden text-left sm:block">
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  {words.hello}, {firstName}!
                </p>

                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {words.citizen}
                </p>
              </div>

              {/* Arrow */}

              <ChevronDown
                size={16}
                className={`text-slate-600 transition-transform duration-200 dark:text-slate-300 ${
                  showMenu ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* =================================================
                DROPDOWN
            ================================================== */}

            {showMenu && (
              <div
                className="absolute right-0 top-[calc(100%+10px)] z-50 w-64 overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-700 dark:bg-slate-900"
                role="menu"
              >
                {/* User Header */}

                <div className="mb-2 flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-3 dark:bg-slate-800">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 font-bold text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300">
                    {avatarLetter}
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
                      {fullName}
                    </p>

                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {words.citizen}
                    </p>
                  </div>
                </div>

                {/* Profile */}

                <button
                  type="button"
                  onClick={handleProfile}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                  role="menuitem"
                >
                  <UserRound size={19} strokeWidth={1.8} />

                  <span>{words.profile}</span>
                </button>

                {/* Settings */}

                <button
                  type="button"
                  onClick={handleSettings}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                  role="menuitem"
                >
                  <Settings size={19} strokeWidth={1.8} />

                  <span>{words.settings}</span>
                </button>

                {/* Divider */}

                <div className="my-2 border-t border-slate-100 dark:border-slate-800" />

                {/* Logout */}

                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-red-600 transition hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/30"
                  role="menuitem"
                >
                  <LogOut size={19} strokeWidth={1.8} />

                  <span>{words.logout}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default DashboardHeader;
