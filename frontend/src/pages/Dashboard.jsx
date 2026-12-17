import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { ClipboardList, Clock3, Settings2, CheckCircle2 } from "lucide-react";

import Sidebar from "../components/Sidebar";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import StatCard from "../components/dashboard/StatCard";
import ReportCard from "../components/dashboard/ReportCard";
import CategoryChart from "../components/dashboard/CategoryChart";
import CivicAwareness from "../components/dashboard/CivicAwareness";
import PromoBanner from "../components/dashboard/PromoBanner";

import { useLanguage } from "../context/LanguageContext.jsx";

function Dashboard() {
  const { t, language } = useLanguage();
  const navigate = useNavigate();

  const [reports, setReports] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // DATE LOCALE
  const locale =
    language === "bengali" ? "bn-IN" : language === "hindi" ? "hi-IN" : "en-IN";

  // FETCH REPORTS FROM BACKEND
  const fetchReports = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      // CHECK TOKEN
      if (!token) {
        localStorage.removeItem("token");
        navigate("/login", { replace: true });
        return;
      }

      const response = await fetch(
        "http://localhost:5000/api/reports/my-reports",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const data = await response.json();

      // CHECK EXPIRED OR INVALID TOKEN
      if (response.status === 401) {
        localStorage.removeItem("token");
        navigate("/login", { replace: true });
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || t("unableFetchReports"));
      }

      setReports(data.reports || []);
    } catch (err) {
      console.error("Dashboard Fetch Error:", err);
      setError(err.message || t("somethingWentWrong"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  // CALCULATE STATISTICS
  const totalReports = reports.length;

  const pendingReports = reports.filter(
    (report) => report.status === "Pending",
  ).length;

  const inProgressReports = reports.filter(
    (report) => report.status === "In Progress",
  ).length;

  const resolvedReports = reports.filter(
    (report) => report.status === "Resolved",
  ).length;

  const stats = [
    {
      icon: ClipboardList,
      number: totalReports,
      title: t("totalReports"),
      subtitle: t("allReportsSubmitted"),
      color: "emerald",
    },
    {
      icon: Clock3,
      number: pendingReports,
      title: t("pending"),
      subtitle: t("waitingForAction"),
      color: "orange",
    },
    {
      icon: Settings2,
      number: inProgressReports,
      title: t("inProgress"),
      subtitle: t("currentlyBeingHandled"),
      color: "blue",
    },
    {
      icon: CheckCircle2,
      number: resolvedReports,
      title: t("resolved"),
      subtitle: t("successfullyResolved"),
      color: "green",
    },
  ];

  // SEARCH REPORTS
  const filteredReports = reports.filter((report) => {
    const query = searchQuery.toLowerCase();

    return (
      report.title?.toLowerCase().includes(query) ||
      report.location?.toLowerCase().includes(query) ||
      report.category?.toLowerCase().includes(query) ||
      report.status?.toLowerCase().includes(query)
    );
  });

  const recentReports = filteredReports.slice(0, 5);

  // CATEGORY ICON
  const getCategoryIcon = (category) => {
    const icons = {
      "Road / Pothole": "🛣️",
      "Street Light": "💡",
      Garbage: "🗑️",
      "Water Supply": "💧",
      Others: "📍",
    };

    return icons[category] || "📍";
  };

  // FORMAT REPORT DATA
  const formatReport = (report) => {
    const date = new Date(report.created_at);

    const formattedTime = Number.isNaN(date.getTime())
      ? t("dateUnavailable")
      : date.toLocaleDateString(locale, {
          day: "numeric",
          month: "short",
          year: "numeric",
        });

    return {
      ...report,
      icon: getCategoryIcon(report.category),
      time: formattedTime,
    };
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="flex">
        <Sidebar />

        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl space-y-6">
            {/* HEADER */}
            <DashboardHeader />

            {/* PAGE HEADING */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                  {t("welcomeBack")}
                </h1>

                <p className="mt-1 text-slate-600 dark:text-slate-400">
                  {t("dashboardSubtitle")}
                </p>
              </div>

              {/* SEARCH */}
              <div className="relative">
                <input
                  type="text"
                  placeholder={t("searchReports")}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-10 pr-4 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white sm:w-80"
                />

                <svg
                  className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
            </div>

            {/* ERROR MESSAGE */}
            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-4 dark:border-red-900 dark:bg-red-950/30">
                <p className="text-sm text-red-700 dark:text-red-400">
                  {error}
                </p>

                <button
                  onClick={fetchReports}
                  className="mt-3 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
                >
                  {t("tryAgain")}
                </button>
              </div>
            )}

            {/* STATISTICS */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat) => (
                <StatCard key={stat.title} {...stat} />
              ))}
            </div>

            {/* REPORT NEW ISSUE */}
            <div className="rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 p-6 shadow-lg">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="text-white">
                  <h3 className="mb-1 text-xl font-bold">
                    {t("seeSomething")}
                  </h3>

                  <p className="text-sm text-emerald-100">
                    {t("reportDifference")}
                  </p>
                </div>

                <Link
                  to="/report"
                  className="inline-flex items-center gap-2 self-start rounded-xl bg-white px-6 py-3 font-semibold text-emerald-700 transition-colors hover:bg-emerald-50 sm:self-center"
                >
                  <span>+ {t("reportNewIssue")}</span>

                  <svg
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </Link>
              </div>
            </div>

            {/* RECENT REPORTS + CATEGORY CHART */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {/* RECENT REPORTS */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-800 lg:col-span-2">
                <div className="mb-6 flex items-center justify-between">
                  <h3 className="font-semibold text-slate-900 dark:text-white">
                    {t("recentReports")}
                  </h3>

                  <Link
                    to="/reports"
                    className="flex items-center gap-1 text-sm font-medium text-emerald-600 hover:text-emerald-700 dark:text-emerald-400"
                  >
                    {t("viewAll")}

                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </Link>
                </div>

                {loading ? (
                  <div className="py-10 text-center text-slate-500 dark:text-slate-400">
                    {t("loadingReports")}
                  </div>
                ) : recentReports.length > 0 ? (
                  <div className="space-y-3">
                    {recentReports.map((report) => (
                      <ReportCard
                        key={report.id}
                        report={formatReport(report)}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="py-10 text-center">
                    <div className="mb-3 text-4xl">📋</div>

                    <p className="font-medium text-slate-700 dark:text-slate-300">
                      {searchQuery
                        ? t("noMatchingReports")
                        : t("noReportsSubmitted")}
                    </p>

                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                      {searchQuery
                        ? t("tryAnotherKeyword")
                        : t("reportsAppearHere")}
                    </p>
                  </div>
                )}
              </div>

              {/* CATEGORY CHART */}
              <CategoryChart reports={reports} />
            </div>

            {/* CIVIC AWARENESS */}
            <CivicAwareness />

            {/* PROMO BANNER */}
            <PromoBanner />

            {/* FOOTER */}
            <div className="flex items-center justify-center gap-2 py-4 text-slate-600 dark:text-slate-400">
              <span className="text-2xl">🌱</span>

              <span className="font-medium">{t("citizensToday")}</span>

              <span className="text-slate-400">|</span>

              <span className="font-medium">{t("cleanerTomorrow")}</span>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
