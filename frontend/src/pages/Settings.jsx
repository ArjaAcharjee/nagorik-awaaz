import { useState } from "react";
import { Link } from "react-router-dom";
import { Home, ChevronRight, Sprout } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

import Sidebar from "../components/Sidebar";
import DashboardHeader from "../components/dashboard/DashboardHeader";

import SettingsNav from "../components/settings/SettingsNav";

import GeneralSettings from "../components/settings/GeneralSettings";
import AccountSettings from "../components/settings/AccountSettings";
import NotificationsSettings from "../components/settings/NotificationsSettings";
import PrivacySecurity from "../components/settings/PrivacySecurity";
import LocationSettings from "../components/settings/LocationSettings";
import LanguageRegion from "../components/settings/LanguageRegion";
import Appearance from "../components/settings/Appearance";
import DataStorage from "../components/settings/DataStorage";

import DangerZone from "../components/settings/DangerZone";
import HelpSupport from "../components/settings/HelpSupport";

function Settings() {
  const { language } = useLanguage();

  const translations = {
    english: {
      settings: "Settings",
      description: "Manage your account, preferences and application settings.",
      quote: "Better settings",
      quoteLine: "for a better experience.",
      citizens: "Citizens Today",
      tomorrow: "Cleaner Tomorrow",
      footerQuote: "A Cleaner, Safer, Stronger Kolkata",
    },
    bengali: {
      settings: "সেটিংস",
      description:
        "আপনার অ্যাকাউন্ট, পছন্দসমূহ এবং অ্যাপ্লিকেশনের সেটিংস পরিচালনা করুন।",
      quote: "উন্নত সেটিংস",
      quoteLine: "উন্নত অভিজ্ঞতার জন্য।",
      citizens: "আজকের নাগরিক",
      tomorrow: "আগামীর পরিচ্ছন্নতা",
      footerQuote: "পরিচ্ছন্ন, নিরাপদ ও শক্তিশালী কলকাতা",
    },
    hindi: {
      settings: "सेटिंग्स",
      description:
        "अपने अकाउंट, प्राथमिकताओं और एप्लिकेशन सेटिंग्स को प्रबंधित करें।",
      quote: "बेहतर सेटिंग्स",
      quoteLine: "बेहतर अनुभव के लिए।",
      citizens: "आज के नागरिक",
      tomorrow: "स्वच्छ कल",
      footerQuote: "स्वच्छ, सुरक्षित और सशक्त कोलकाता",
    },
  };

  const t = translations[language] || translations.english;

  const [activeSection, setActiveSection] = useState("general-settings");

  const renderActiveSection = () => {
    switch (activeSection) {
      case "general-settings":
        return <GeneralSettings />;

      case "notifications-settings":
        return <NotificationsSettings />;

      case "privacy-security":
        return <PrivacySecurity />;

      case "account-settings":
        return <AccountSettings />;

      case "location-settings":
        return <LocationSettings />;

      case "appearance-settings":
        return <Appearance />;

      case "language-region":
        return <LanguageRegion />;

      case "data-storage":
        return <DataStorage />;

      default:
        return <GeneralSettings />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="flex min-h-screen">
        <Sidebar />

        <main className="min-w-0 flex-1 px-4 pb-6 pt-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[1500px] space-y-6">
            <DashboardHeader />

            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm">
              <Link
                to="/dashboard"
                className="text-slate-500 transition hover:text-emerald-600 dark:text-slate-400"
              >
                <Home size={16} />
              </Link>

              <ChevronRight size={15} className="text-slate-400" />

              <span className="font-medium text-emerald-600">{t.settings}</span>
            </div>

            {/* Page Heading */}
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                  {t.settings}
                </h1>

                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {t.description}
                </p>
              </div>

              <div className="hidden rounded-2xl border border-emerald-100 bg-emerald-50 px-6 py-4 text-emerald-800 shadow-sm dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200 lg:block">
                <p className="text-sm font-medium italic leading-6">
                  “{t.quote}
                  <br />
                  {t.quoteLine}”
                </p>
              </div>
            </div>

            {/* Settings Layout */}
            <div className="grid items-start gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
              {/* Left Navigation */}
              <aside className="lg:sticky lg:top-6">
                <SettingsNav
                  activeSection={activeSection}
                  onNavigate={setActiveSection}
                />
              </aside>

              {/* Right Content */}
              <div className="min-w-0 space-y-6">
                {/* Selected Settings Page */}
                <section
                  key={activeSection}
                  className="min-w-0 animate-in fade-in duration-300"
                >
                  {renderActiveSection()}
                </section>

                {/* Help & Support - Always Visible */}
                <section id="help-support">
                  <HelpSupport />
                </section>

                {/* Danger Zone - Always Visible */}
                <section id="danger-zone">
                  <DangerZone />
                </section>
              </div>
            </div>

            {/* Footer */}
            <footer className="flex flex-col gap-3 border-t border-slate-200 pt-5 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-2">
                <Sprout size={17} className="text-emerald-600" />

                <span className="font-bold text-slate-800 dark:text-white">
                  Nagorik Awaaz
                </span>

                <span>|</span>
                <span>{t.citizens}</span>
                <span>•</span>
                <span>{t.tomorrow}</span>
              </div>

              <p className="italic">{t.footerQuote}</p>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Settings;
