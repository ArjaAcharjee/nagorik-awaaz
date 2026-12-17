import { useState } from "react";
import { useLanguage } from "../../context/LanguageContext";

function DangerZone() {
  const { language } = useLanguage();

  const translations = {
    english: {
      title: "Danger Zone",
      subtitle: "These actions cannot be undone.",
      deactivateAccount: "Deactivate Account",
      deactivateDescription: "Temporarily disable your account",
      deactivateConfirmation:
        "Are you sure you want to deactivate your account?",
      deactivate: "Deactivate",
      cancel: "Cancel",
      deleteAccount: "Delete Account",
      deleteDescription: "Permanently delete your account and all data",
      deleteConfirmation:
        "This action cannot be undone. Are you sure you want to permanently delete your account?",
      deactivatedMessage: "Your account has been temporarily deactivated.",
      deletedMessage: "Account deletion request submitted.",
    },

    bengali: {
      title: "বিপজ্জনক বিভাগ",
      subtitle: "এই কাজগুলো আর পূর্বাবস্থায় ফিরিয়ে আনা যাবে না।",
      deactivateAccount: "অ্যাকাউন্ট নিষ্ক্রিয় করুন",
      deactivateDescription: "সাময়িকভাবে আপনার অ্যাকাউন্ট বন্ধ করুন",
      deactivateConfirmation:
        "আপনি কি নিশ্চিত যে আপনার অ্যাকাউন্ট নিষ্ক্রিয় করতে চান?",
      deactivate: "নিষ্ক্রিয় করুন",
      cancel: "বাতিল করুন",
      deleteAccount: "অ্যাকাউন্ট মুছে ফেলুন",
      deleteDescription:
        "আপনার অ্যাকাউন্ট এবং সমস্ত তথ্য স্থায়ীভাবে মুছে ফেলুন",
      deleteConfirmation:
        "এই কাজটি আর পূর্বাবস্থায় ফিরিয়ে আনা যাবে না। আপনি কি নিশ্চিত যে আপনার অ্যাকাউন্ট স্থায়ীভাবে মুছে ফেলতে চান?",
      deactivatedMessage: "আপনার অ্যাকাউন্ট সাময়িকভাবে নিষ্ক্রিয় করা হয়েছে।",
      deletedMessage: "অ্যাকাউন্ট মুছে ফেলার অনুরোধ জমা দেওয়া হয়েছে।",
    },

    hindi: {
      title: "खतरनाक क्षेत्र",
      subtitle: "इन कार्यों को वापस नहीं किया जा सकता।",
      deactivateAccount: "खाता निष्क्रिय करें",
      deactivateDescription: "अपने खाते को अस्थायी रूप से बंद करें",
      deactivateConfirmation:
        "क्या आप वाकई अपना खाता निष्क्रिय करना चाहते हैं?",
      deactivate: "निष्क्रिय करें",
      cancel: "रद्द करें",
      deleteAccount: "खाता हटाएं",
      deleteDescription: "अपने खाते और सभी डेटा को स्थायी रूप से हटाएं",
      deleteConfirmation:
        "इस कार्य को वापस नहीं किया जा सकता। क्या आप वाकई अपना खाता स्थायी रूप से हटाना चाहते हैं?",
      deactivatedMessage: "आपका खाता अस्थायी रूप से निष्क्रिय कर दिया गया है।",
      deletedMessage: "खाता हटाने का अनुरोध जमा कर दिया गया है।",
    },
  };

  const t = translations[language] || translations.english;

  const [showDeactivate, setShowDeactivate] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [message, setMessage] = useState("");

  const handleDeactivate = () => {
    setMessage(t.deactivatedMessage);
    setShowDeactivate(false);
  };

  const handleDelete = () => {
    setMessage(t.deletedMessage);
    setShowDelete(false);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-red-100 bg-white shadow-sm dark:border-red-950 dark:bg-slate-900">
      {/* Header */}
      <div className="flex items-center gap-3 bg-red-50 px-6 py-4 dark:bg-red-950/30">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-100 text-lg text-red-600 dark:bg-red-950">
          🗑️
        </div>

        <div>
          <h2 className="font-bold text-red-600 dark:text-red-400">
            {t.title}
          </h2>

          <p className="text-sm text-red-500 dark:text-red-400">{t.subtitle}</p>
        </div>
      </div>

      {/* Deactivate */}
      <button
        type="button"
        onClick={() => {
          setShowDeactivate((prev) => !prev);
          setShowDelete(false);
          setMessage("");
        }}
        className="flex w-full items-center gap-4 border-b border-red-100 px-6 py-4 text-left transition hover:bg-red-50/50 dark:border-red-950 dark:hover:bg-red-950/20"
      >
        <span className="text-lg text-red-500">⏸</span>

        <span className="min-w-0 flex-1">
          <span className="block font-semibold text-slate-800 dark:text-slate-200">
            {t.deactivateAccount}
          </span>

          <span className="block text-sm text-slate-500 dark:text-slate-400">
            {t.deactivateDescription}
          </span>
        </span>

        <span className="text-xl text-red-500">
          {showDeactivate ? "⌃" : "›"}
        </span>
      </button>

      {/* Deactivate Confirmation */}
      {showDeactivate && (
        <div className="bg-red-50/50 px-6 py-4 dark:bg-red-950/20">
          <p className="mb-3 text-sm text-red-700 dark:text-red-300">
            {t.deactivateConfirmation}
          </p>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleDeactivate}
              className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
            >
              {t.deactivate}
            </button>

            <button
              type="button"
              onClick={() => setShowDeactivate(false)}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
            >
              {t.cancel}
            </button>
          </div>
        </div>
      )}

      {/* Delete */}
      <button
        type="button"
        onClick={() => {
          setShowDelete((prev) => !prev);
          setShowDeactivate(false);
          setMessage("");
        }}
        className="flex w-full items-center gap-4 px-6 py-4 text-left transition hover:bg-red-50/50 dark:hover:bg-red-950/20"
      >
        <span className="text-lg text-red-500">🗑️</span>

        <span className="min-w-0 flex-1">
          <span className="block font-semibold text-red-600 dark:text-red-400">
            {t.deleteAccount}
          </span>

          <span className="block text-sm text-slate-500 dark:text-slate-400">
            {t.deleteDescription}
          </span>
        </span>

        <span className="text-xl text-red-500">{showDelete ? "⌃" : "›"}</span>
      </button>

      {/* Delete Confirmation */}
      {showDelete && (
        <div className="bg-red-50/50 px-6 py-4 dark:bg-red-950/20">
          <p className="mb-3 text-sm text-red-700 dark:text-red-300">
            {t.deleteConfirmation}
          </p>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleDelete}
              className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
            >
              {t.deleteAccount}
            </button>

            <button
              type="button"
              onClick={() => setShowDelete(false)}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
            >
              {t.cancel}
            </button>
          </div>
        </div>
      )}

      {/* Message */}
      {message && (
        <div className="border-t border-red-100 px-6 py-3 text-sm font-medium text-emerald-600 dark:border-red-950">
          {message}
        </div>
      )}
    </div>
  );
}

export default DangerZone;
