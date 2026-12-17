import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";

import { LoaderCircle, AlertCircle, FileText, SearchX } from "lucide-react";

import Sidebar from "../components/Sidebar";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import ReportsHeader from "../components/reports/ReportsHeader";
import ReportFilters from "../components/reports/ReportFilters";
import ReportList from "../components/reports/ReportList";
import ReportDetails from "../components/reports/ReportDetails";
import StatusTimeline from "../components/reports/StatusTimeline";
import HelpCard from "../components/reports/HelpCard";
import { useLanguage } from "../context/LanguageContext";

const API_URL = "http://localhost:5000";

function Reports() {
  const { id } = useParams();
  const { language } = useLanguage();

  const translations = {
    english: {
      loading: "Loading your reports...",
      loginRequired: "Please login to view your reports.",
      fetchFailed: "Failed to fetch reports.",
      somethingWrong: "Something went wrong.",
      dateUnavailable: "Date unavailable",
      unableToLoad: "Unable to Load Reports",
      noReports: "No Reports Found",
      noReportsDescription:
        "You haven't submitted any reports yet. Your submitted reports will appear here.",
      noMatching: "No Matching Reports",
      noMatchingDescription: "No reports match your search or selected filter.",
    },

    bengali: {
      loading: "আপনার অভিযোগগুলি লোড হচ্ছে...",
      loginRequired: "আপনার অভিযোগ দেখতে অনুগ্রহ করে লগইন করুন।",
      fetchFailed: "অভিযোগগুলি লোড করা যায়নি।",
      somethingWrong: "কিছু একটা সমস্যা হয়েছে।",
      dateUnavailable: "তারিখ পাওয়া যায়নি",
      unableToLoad: "অভিযোগ লোড করা সম্ভব হয়নি",
      noReports: "কোনো অভিযোগ পাওয়া যায়নি",
      noReportsDescription:
        "আপনি এখনও কোনো অভিযোগ জমা দেননি। আপনার জমা দেওয়া অভিযোগগুলি এখানে দেখা যাবে।",
      noMatching: "কোনো মিলযুক্ত অভিযোগ পাওয়া যায়নি",
      noMatchingDescription:
        "আপনার সার্চ অথবা নির্বাচিত ফিল্টারের সঙ্গে কোনো অভিযোগ মেলেনি।",
    },

    hindi: {
      loading: "आपकी रिपोर्ट लोड हो रही हैं...",
      loginRequired: "अपनी रिपोर्ट देखने के लिए कृपया लॉगिन करें।",
      fetchFailed: "रिपोर्ट प्राप्त नहीं की जा सकीं।",
      somethingWrong: "कुछ गलत हो गया।",
      dateUnavailable: "तारीख उपलब्ध नहीं है",
      unableToLoad: "रिपोर्ट लोड नहीं हो सकीं",
      noReports: "कोई रिपोर्ट नहीं मिली",
      noReportsDescription:
        "आपने अभी तक कोई रिपोर्ट जमा नहीं की है। आपकी जमा की गई रिपोर्ट यहां दिखाई देंगी।",
      noMatching: "कोई मिलती-जुलती रिपोर्ट नहीं मिली",
      noMatchingDescription:
        "आपकी खोज या चुने गए फ़िल्टर से कोई रिपोर्ट मेल नहीं खाती।",
    },
  };

  const t = translations[language] || translations.english;

  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedReport, setSelectedReport] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch logged-in user's reports
  useEffect(() => {
    const fetchMyReports = async () => {
      try {
        setLoading(true);
        setError("");

        const token = localStorage.getItem("token");

        if (!token) {
          throw new Error(t.loginRequired);
        }

        const response = await fetch(`${API_URL}/api/reports/my-reports`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || t.fetchFailed);
        }

        const formattedReports = (data.reports || []).map((report) => {
          const images = (report.images || [])
            .filter(Boolean)
            .map((image) =>
              image.startsWith("http") ? image : `${API_URL}${image}`,
            );

          return {
            id: String(report.id),
            title: report.title,
            location: report.location,
            date: report.created_at
              ? new Date(report.created_at).toLocaleDateString(
                  language === "bengali"
                    ? "bn-IN"
                    : language === "hindi"
                      ? "hi-IN"
                      : "en-IN",
                  {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  },
                )
              : t.dateUnavailable,
            status: report.status,
            category: report.category,
            priority: report.priority,
            description: report.description,
            images,
            image: images[0] || null,
            aiConfidence: "—",
          };
        });

        setReports(formattedReports);
      } catch (err) {
        console.error("My Reports Error:", err);
        setError(err.message || t.somethingWrong);
      } finally {
        setLoading(false);
      }
    };

    fetchMyReports();
  }, [language]);

  // Filter reports
  const filteredReports = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return reports.filter((report) => {
      const normalizedStatus = report.status
        ?.toLowerCase()
        .replace(/\s+/g, "-");

      const matchesStatus =
        activeFilter === "all" || normalizedStatus === activeFilter;

      const matchesSearch =
        !query ||
        report.title?.toLowerCase().includes(query) ||
        report.location?.toLowerCase().includes(query) ||
        report.id?.toLowerCase().includes(query) ||
        report.category?.toLowerCase().includes(query);

      return matchesStatus && matchesSearch;
    });
  }, [reports, activeFilter, searchQuery]);

  // Select report using URL ID first
  const currentReport =
    filteredReports.find((report) => report.id === id) ||
    filteredReports.find((report) => report.id === selectedReport?.id) ||
    filteredReports[0] ||
    null;

  // Report counts
  const counts = {
    all: reports.length,

    pending: reports.filter((report) => report.status === "Pending").length,

    "in-progress": reports.filter((report) => report.status === "In Progress")
      .length,

    resolved: reports.filter((report) => report.status === "Resolved").length,

    rejected: reports.filter((report) => report.status === "Rejected").length,
  };

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950">
      <Sidebar />

      <div className="min-w-0 flex-1">
        <DashboardHeader />

        <main className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6 lg:p-8">
          <ReportsHeader />

          <ReportFilters
            activeFilter={activeFilter}
            setActiveFilter={setActiveFilter}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            counts={counts}
          />

          {/* Loading State */}
          {loading ? (
            <div className="flex min-h-[300px] flex-col items-center justify-center gap-3">
              <LoaderCircle
                size={36}
                className="animate-spin text-emerald-600"
              />
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                {t.loading}
              </p>
            </div>
          ) : error ? (
            /* Error State */
            <div className="flex min-h-[250px] flex-col items-center justify-center rounded-2xl border border-red-200 bg-red-50 p-8 text-center dark:border-red-900/40 dark:bg-red-950/20">
              <div className="mb-4 rounded-full bg-red-100 p-4 dark:bg-red-900/30">
                <AlertCircle size={30} className="text-red-600" />
              </div>

              <h3 className="text-lg font-semibold text-red-700 dark:text-red-400">
                {t.unableToLoad}
              </h3>

              <p className="mt-2 text-sm text-red-600 dark:text-red-400">
                {error}
              </p>
            </div>
          ) : reports.length === 0 ? (
            /* No Reports State */
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
              <div className="mb-4 rounded-2xl bg-emerald-50 p-5 dark:bg-emerald-950/30">
                <FileText size={36} className="text-emerald-600" />
              </div>

              <h3 className="text-lg font-semibold text-slate-800 dark:text-white">
                {t.noReports}
              </h3>

              <p className="mt-2 max-w-sm text-sm text-slate-500 dark:text-slate-400">
                {t.noReportsDescription}
              </p>
            </div>
          ) : filteredReports.length === 0 ? (
            /* No Search Results State */
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
              <div className="mb-4 rounded-2xl bg-slate-100 p-5 dark:bg-slate-800">
                <SearchX size={36} className="text-slate-500" />
              </div>

              <h3 className="text-lg font-semibold text-slate-800 dark:text-white">
                {t.noMatching}
              </h3>

              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                {t.noMatchingDescription}
              </p>
            </div>
          ) : (
            /* Reports Content */
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-5">
                <ReportList
                  reports={filteredReports}
                  selectedReport={currentReport}
                  onSelectReport={setSelectedReport}
                />
              </div>

              <div className="min-w-0 space-y-6 lg:col-span-7">
                {currentReport && (
                  <>
                    <ReportDetails report={currentReport} />

                    <StatusTimeline report={currentReport} />

                    <HelpCard />
                  </>
                )}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default Reports;
