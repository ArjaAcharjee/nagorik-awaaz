import { useLanguage } from "../../context/LanguageContext";

function StatusTimeline({ status = "Pending" }) {
  const { language } = useLanguage();

  const translations = {
    english: {
      title: "Status Timeline",
      subtitle: "Track the progress of your reported issue.",
      submitted: "Report Submitted",
      submittedDescription: "Your report has been successfully submitted.",
      inProgress: "In Progress",
      progressDescription: "The concerned team is working on the issue.",
      resolved: "Resolved",
      resolvedDescription: "The reported issue has been resolved.",
      rejected: "Report Rejected",
      rejectedDescription:
        "This report has been rejected by the concerned authority.",
      currentStatus: "Current Status",
    },
    bengali: {
      title: "স্ট্যাটাস টাইমলাইন",
      subtitle: "আপনার রিপোর্ট করা সমস্যার অগ্রগতি ট্র্যাক করুন।",
      submitted: "রিপোর্ট জমা হয়েছে",
      submittedDescription: "আপনার রিপোর্ট সফলভাবে জমা হয়েছে।",
      inProgress: "প্রক্রিয়াধীন",
      progressDescription: "সংশ্লিষ্ট টিম সমস্যাটির সমাধানে কাজ করছে।",
      resolved: "সমাধান হয়েছে",
      resolvedDescription: "রিপোর্ট করা সমস্যাটির সমাধান করা হয়েছে।",
      rejected: "রিপোর্ট বাতিল হয়েছে",
      rejectedDescription: "সংশ্লিষ্ট কর্তৃপক্ষ এই রিপোর্টটি বাতিল করেছে।",
      currentStatus: "বর্তমান অবস্থা",
    },
    hindi: {
      title: "स्थिति टाइमलाइन",
      subtitle: "अपनी दर्ज की गई समस्या की प्रगति ट्रैक करें।",
      submitted: "रिपोर्ट जमा की गई",
      submittedDescription: "आपकी रिपोर्ट सफलतापूर्वक जमा की गई है।",
      inProgress: "प्रगति पर",
      progressDescription: "संबंधित टीम इस समस्या पर काम कर रही है।",
      resolved: "समाधान हो गया",
      resolvedDescription: "रिपोर्ट की गई समस्या का समाधान हो गया है।",
      rejected: "रिपोर्ट अस्वीकार की गई",
      rejectedDescription:
        "संबंधित प्राधिकरण ने इस रिपोर्ट को अस्वीकार कर दिया है।",
      currentStatus: "वर्तमान स्थिति",
    },
  };

  const t = translations[language] || translations.english;

  const steps = [
    {
      id: "submitted",
      title: t.submitted,
      description: t.submittedDescription,
    },
    {
      id: "progress",
      title: t.inProgress,
      description: t.progressDescription,
    },
    {
      id: "resolved",
      title: t.resolved,
      description: t.resolvedDescription,
    },
  ];

  const statusIndex = {
    Pending: 0,
    "In Progress": 1,
    Resolved: 2,
  };

  const isRejected = status === "Rejected";

  const currentStep = statusIndex[status] ?? 0;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      {/* Header */}
      <div className="mb-5">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          {t.title}
        </h2>

        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {t.subtitle}
        </p>
      </div>

      {/* Rejected Status */}
      {isRejected ? (
        <div>
          <div className="relative flex gap-4">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-emerald-500 bg-emerald-500 text-sm font-bold text-white">
              ✓
            </div>

            <div className="pb-6">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                {t.submitted}
              </h3>

              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {t.submittedDescription}
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-red-500 bg-red-500 text-sm font-bold text-white">
              ×
            </div>

            <div>
              <h3 className="text-sm font-semibold text-red-600 dark:text-red-400">
                {t.rejected}
              </h3>

              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {t.rejectedDescription}
              </p>

              <span className="mt-2 inline-flex rounded-full bg-red-50 px-2.5 py-1 text-[11px] font-semibold text-red-600 dark:bg-red-950/40 dark:text-red-400">
                {t.currentStatus}
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div>
          {steps.map((step, index) => {
            const completed = index <= currentStep;
            const active = index === currentStep;

            return (
              <div key={step.id} className="relative flex gap-4">
                {/* Timeline Line */}
                {index !== steps.length - 1 && (
                  <div
                    className={`absolute left-[15px] top-8 h-[calc(100%-8px)] w-0.5 ${
                      index < currentStep
                        ? "bg-emerald-500"
                        : "bg-slate-200 dark:bg-slate-700"
                    }`}
                  />
                )}

                {/* Circle */}
                <div className="relative z-10 shrink-0">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-full border-2 text-sm font-bold ${
                      completed
                        ? "border-emerald-500 bg-emerald-500 text-white"
                        : "border-slate-300 bg-white text-slate-400 dark:border-slate-600 dark:bg-slate-900"
                    } ${
                      active
                        ? "ring-4 ring-emerald-100 dark:ring-emerald-950"
                        : ""
                    }`}
                  >
                    {completed ? "✓" : index + 1}
                  </div>
                </div>

                {/* Content */}
                <div
                  className={`${index === steps.length - 1 ? "pb-0" : "pb-6"}`}
                >
                  <h3
                    className={`text-sm font-semibold ${
                      completed
                        ? "text-slate-900 dark:text-white"
                        : "text-slate-400 dark:text-slate-500"
                    }`}
                  >
                    {step.title}
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                    {step.description}
                  </p>

                  {active && (
                    <span className="mt-2 inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400">
                      {t.currentStatus}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default StatusTimeline;
