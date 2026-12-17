import { useEffect, useState } from "react";
import { useLanguage } from "../../context/LanguageContext";

function ReportDetails({ report }) {
  const [selectedImage, setSelectedImage] = useState("");
  const { language } = useLanguage();

  const translations = {
    english: {
      selectReport: "Select a report",
      selectReportDescription:
        "Select a report from the list to view its details.",
      reportedOn: "Reported on",
      moreOptions: "More options",
      moreOptionsAlert: "More options will be available soon.",
      noImages: "No images uploaded",
      uploadedImage: "uploaded image",
      uploadedImages: "uploaded images",
      viewImage: "View image",
      reportImage: "Report image",
      locationUnavailable: "Location unavailable",
      viewOnMap: "View on Map",
      category: "Category",
      priority: "Priority",
      aiSuggestion: "AI Suggestion",
      issueClassification: "Issue classification",
      confidence: "confidence",
      notAvailable: "Not available",
      description: "Description",
      noDescription: "No description available.",
      pending: "Pending",
      inProgress: "In Progress",
      resolved: "Resolved",
      rejected: "Rejected",
      high: "High",
      medium: "Medium",
      low: "Low",
      critical: "Critical",
    },
    bengali: {
      selectReport: "একটি রিপোর্ট নির্বাচন করুন",
      selectReportDescription:
        "বিস্তারিত দেখতে তালিকা থেকে একটি রিপোর্ট নির্বাচন করুন।",
      reportedOn: "রিপোর্ট জমা দেওয়ার তারিখ",
      moreOptions: "আরও অপশন",
      moreOptionsAlert: "আরও অপশন শীঘ্রই উপলব্ধ হবে।",
      noImages: "কোনো ছবি আপলোড করা হয়নি",
      uploadedImage: "টি ছবি আপলোড করা হয়েছে",
      uploadedImages: "টি ছবি আপলোড করা হয়েছে",
      viewImage: "ছবি দেখুন",
      reportImage: "রিপোর্টের ছবি",
      locationUnavailable: "অবস্থান উপলব্ধ নয়",
      viewOnMap: "ম্যাপে দেখুন",
      category: "বিভাগ",
      priority: "অগ্রাধিকার",
      aiSuggestion: "AI-এর পরামর্শ",
      issueClassification: "সমস্যার শ্রেণিবিভাগ",
      confidence: "নির্ভরযোগ্যতা",
      notAvailable: "উপলব্ধ নয়",
      description: "বিবরণ",
      noDescription: "কোনো বিবরণ উপলব্ধ নেই।",
      pending: "অপেক্ষারত",
      inProgress: "প্রক্রিয়াধীন",
      resolved: "সমাধান হয়েছে",
      rejected: "বাতিল",
      high: "উচ্চ",
      medium: "মাঝারি",
      low: "কম",
      critical: "অতি গুরুত্বপূর্ণ",
    },
    hindi: {
      selectReport: "एक रिपोर्ट चुनें",
      selectReportDescription: "विवरण देखने के लिए सूची से एक रिपोर्ट चुनें।",
      reportedOn: "रिपोर्ट दर्ज करने की तारीख",
      moreOptions: "अधिक विकल्प",
      moreOptionsAlert: "अधिक विकल्प जल्द उपलब्ध होंगे।",
      noImages: "कोई तस्वीर अपलोड नहीं की गई",
      uploadedImage: "तस्वीर अपलोड की गई",
      uploadedImages: "तस्वीरें अपलोड की गईं",
      viewImage: "तस्वीर देखें",
      reportImage: "रिपोर्ट की तस्वीर",
      locationUnavailable: "स्थान उपलब्ध नहीं है",
      viewOnMap: "मैप पर देखें",
      category: "श्रेणी",
      priority: "प्राथमिकता",
      aiSuggestion: "AI सुझाव",
      issueClassification: "समस्या का वर्गीकरण",
      confidence: "विश्वसनीयता",
      notAvailable: "उपलब्ध नहीं",
      description: "विवरण",
      noDescription: "कोई विवरण उपलब्ध नहीं है।",
      pending: "लंबित",
      inProgress: "प्रगति पर",
      resolved: "हल हो गया",
      rejected: "अस्वीकृत",
      high: "उच्च",
      medium: "मध्यम",
      low: "कम",
      critical: "अति गंभीर",
    },
  };

  const t = translations[language] || translations.english;

  // Get all uploaded images
  const images = report
    ? report.images?.length
      ? report.images
      : report.image
        ? [report.image]
        : []
    : [];

  // Reset selected image whenever selected report changes
  useEffect(() => {
    setSelectedImage(images[0] || "");
  }, [report?.id, report?.image, report?.images]);

  if (!report) {
    return (
      <div className="flex min-h-[500px] items-center justify-center rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div>
          <div className="text-5xl">📋</div>

          <h3 className="mt-4 text-lg font-bold text-slate-800 dark:text-white">
            {t.selectReport}
          </h3>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {t.selectReportDescription}
          </p>
        </div>
      </div>
    );
  }

  const statusStyles = {
    Pending:
      "border-orange-200 bg-orange-50 text-orange-600 dark:border-orange-900/50 dark:bg-orange-950/30 dark:text-orange-400",

    "In Progress":
      "border-blue-200 bg-blue-50 text-blue-600 dark:border-blue-900/50 dark:bg-blue-950/30 dark:text-blue-400",

    Resolved:
      "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-400",

    Rejected:
      "border-red-200 bg-red-50 text-red-600 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400",
  };

  const statusIcons = {
    Pending: "◷",
    "In Progress": "⚙",
    Resolved: "✓",
    Rejected: "×",
  };

  const statusLabels = {
    Pending: t.pending,
    "In Progress": t.inProgress,
    Resolved: t.resolved,
    Rejected: t.rejected,
  };

  const priorityLabels = {
    High: t.high,
    Medium: t.medium,
    Low: t.low,
    Critical: t.critical,
  };

  // Open location in Google Maps
  const handleViewMap = () => {
    if (!report.location) return;

    const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      report.location,
    )}`;

    window.open(mapUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      {/* Header */}
      <div className="border-b border-slate-100 px-5 py-4 dark:border-slate-800">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 className="break-words text-xl font-bold text-slate-900 dark:text-white">
              {report.title}
            </h2>

            <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
              <span>ID: #{report.id}</span>

              <span className="text-slate-300 dark:text-slate-700">|</span>

              <span>
                {t.reportedOn} {report.date}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => alert(t.moreOptionsAlert)}
            aria-label={t.moreOptions}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xl text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            ⋮
          </button>
        </div>

        {/* Status */}
        <div className="mt-4">
          <span
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold ${
              statusStyles[report.status] || statusStyles.Pending
            }`}
          >
            <span className="text-base">
              {statusIcons[report.status] || "◷"}
            </span>

            {statusLabels[report.status] || report.status}
          </span>
        </div>
      </div>

      {/* Image + Information */}
      <div className="grid gap-5 p-5 xl:grid-cols-[1.05fr_0.95fr]">
        {/* Images */}
        <div>
          <div className="flex h-[250px] items-center justify-center overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
            {selectedImage ? (
              <img
                src={selectedImage}
                alt={report.title}
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="text-center text-slate-400">
                <span className="text-4xl">🖼️</span>
                <p className="mt-2 text-sm">{t.noImages}</p>
              </div>
            )}
          </div>

          {/* Image thumbnails */}
          {images.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {images.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  onClick={() => setSelectedImage(image)}
                  aria-label={`${t.viewImage} ${index + 1}`}
                  className={`h-14 w-16 overflow-hidden rounded-lg border-2 transition ${
                    selectedImage === image
                      ? "border-emerald-500"
                      : "border-slate-200 hover:border-emerald-400 dark:border-slate-700"
                  }`}
                >
                  <img
                    src={image}
                    alt={`${t.reportImage} ${index + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            {images.length}{" "}
            {language === "bengali"
              ? t.uploadedImage
              : language === "hindi"
                ? images.length === 1
                  ? t.uploadedImage
                  : t.uploadedImages
                : images.length === 1
                  ? t.uploadedImage
                  : t.uploadedImages}
          </p>
        </div>

        {/* Information */}
        <div className="space-y-3">
          {/* Location */}
          <div className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/60">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-lg dark:bg-emerald-950/50">
                📍
              </div>

              <div className="min-w-0">
                <p className="break-all text-sm font-medium text-slate-800 dark:text-slate-200">
                  {report.location || t.locationUnavailable}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleViewMap}
              disabled={!report.location}
              className="shrink-0 rounded-lg border border-emerald-300 bg-white px-3 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-emerald-700 dark:bg-slate-900 dark:text-emerald-400 dark:hover:bg-emerald-950/30"
            >
              {t.viewOnMap}
            </button>
          </div>

          {/* Category */}
          <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/60">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-lg dark:bg-sky-950/50">
              🅰
            </div>

            <div>
              <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                {report.category}
              </p>

              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t.category}
              </p>
            </div>
          </div>

          {/* Priority */}
          <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/60">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-100 text-lg text-red-600 dark:bg-red-950/50 dark:text-red-400">
              ↑
            </div>

            <div>
              <span
                className={`inline-flex rounded-lg px-3 py-1 text-sm font-semibold ${
                  report.priority === "High" || report.priority === "Critical"
                    ? "bg-red-100 text-red-600 dark:bg-red-950/50 dark:text-red-400"
                    : report.priority === "Medium"
                      ? "bg-orange-100 text-orange-600 dark:bg-orange-950/50 dark:text-orange-400"
                      : "bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300"
                }`}
              >
                {priorityLabels[report.priority] || report.priority}
              </span>

              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {t.priority}
              </p>
            </div>
          </div>

          {/* AI Suggestion */}
          <div className="flex items-center justify-between gap-3 rounded-xl border border-violet-100 bg-violet-50/70 p-3 dark:border-violet-900/40 dark:bg-violet-950/20">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-lg dark:bg-violet-950/50">
                🤖
              </div>

              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {t.aiSuggestion}
                </p>

                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t.issueClassification}
                </p>
              </div>
            </div>

            <span className="rounded-lg border border-violet-200 bg-white px-3 py-2 text-xs font-semibold text-violet-600 dark:border-violet-900/50 dark:bg-slate-900 dark:text-violet-400">
              {report.aiConfidence && report.aiConfidence !== "—"
                ? `${report.aiConfidence} ${t.confidence}`
                : t.notAvailable}
            </span>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="px-5 pb-5">
        <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            {t.description}
          </h3>

          <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-slate-600 dark:text-slate-300">
            {report.description || t.noDescription}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ReportDetails;
