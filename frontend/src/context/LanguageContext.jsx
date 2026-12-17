import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

const LanguageContext = createContext();

const translations = {
  // ================= ENGLISH =================
  english: {
    // Sidebar
    dashboard: "Dashboard",
    myReports: "My Reports",
    notifications: "Notifications",
    settings: "Settings",
    profile: "Profile",
    logout: "Logout",
    reportIssue: "Report an Issue",
    aiAssistant: "AI Assistant",
    yourVoice: "Your Voice",
    ourAction: "Our Action",
    betterTomorrow: "A Better Tomorrow",

    // General
    welcome: "Welcome",
    languageRegion: "Language & Region",

    // Dashboard
    welcomeBack: "Welcome Back, Arja!",
    dashboardSubtitle: "Together for a cleaner and safer Kolkata.",
    searchReports: "Search reports, categories...",
    sessionExpired: "Your session has expired. Please login again.",
    unableFetchReports: "Unable to fetch reports.",
    somethingWentWrong: "Something went wrong.",
    totalReports: "Total Reports",
    allReportsSubmitted: "All reports submitted",
    pending: "Pending",
    waitingForAction: "Waiting for action",
    inProgress: "In Progress",
    currentlyBeingHandled: "Currently being handled",
    resolved: "Resolved",
    successfullyResolved: "Successfully resolved",
    seeSomething: "See something? Say something!",
    reportDifference:
      "Your report can make a real difference in your community.",
    reportNewIssue: "Report a New Issue",
    recentReports: "Recent Reports",
    viewAll: "View All",
    loadingReports: "Loading reports...",
    noMatchingReports: "No matching reports found.",
    noReportsSubmitted: "No reports submitted yet.",
    tryAnotherKeyword: "Try searching with another keyword.",
    reportsAppearHere: "Your submitted reports will appear here.",
    dateUnavailable: "Date unavailable",
    tryAgain: "Try Again",
    citizensToday: "Citizens Today",
    cleanerTomorrow: "Cleaner Tomorrow",
  },

  // ================= BENGALI =================
  bengali: {
    // Sidebar
    dashboard: "ড্যাশবোর্ড",
    myReports: "আমার রিপোর্ট",
    notifications: "বিজ্ঞপ্তি",
    settings: "সেটিংস",
    profile: "প্রোফাইল",
    logout: "লগ আউট",
    reportIssue: "সমস্যা জানান",
    aiAssistant: "এআই সহকারী",
    yourVoice: "আপনার কণ্ঠ",
    ourAction: "আমাদের পদক্ষেপ",
    betterTomorrow: "একটি সুন্দর আগামীকাল",

    // General
    welcome: "স্বাগতম",
    languageRegion: "ভাষা ও অঞ্চল",

    // Dashboard
    welcomeBack: "আবার স্বাগতম, Arja!",
    dashboardSubtitle: "পরিচ্ছন্ন ও নিরাপদ কলকাতার জন্য একসাথে।",
    searchReports: "রিপোর্ট বা ক্যাটাগরি খুঁজুন...",
    sessionExpired: "আপনার সেশন শেষ হয়েছে। আবার লগইন করুন।",
    unableFetchReports: "রিপোর্ট লোড করা যায়নি।",
    somethingWentWrong: "কিছু একটা সমস্যা হয়েছে।",
    totalReports: "মোট রিপোর্ট",
    allReportsSubmitted: "জমা দেওয়া সব রিপোর্ট",
    pending: "অপেক্ষমাণ",
    waitingForAction: "পদক্ষেপের অপেক্ষায়",
    inProgress: "কাজ চলছে",
    currentlyBeingHandled: "বর্তমানে সমাধানের কাজ চলছে",
    resolved: "সমাধান হয়েছে",
    successfullyResolved: "সফলভাবে সমাধান করা হয়েছে",
    seeSomething: "কিছু দেখেছেন? আমাদের জানান!",
    reportDifference: "আপনার রিপোর্ট সমাজে বাস্তব পরিবর্তন আনতে পারে।",
    reportNewIssue: "নতুন সমস্যা জানান",
    recentReports: "সাম্প্রতিক রিপোর্ট",
    viewAll: "সব দেখুন",
    loadingReports: "রিপোর্ট লোড হচ্ছে...",
    noMatchingReports: "কোনো মিলযুক্ত রিপোর্ট পাওয়া যায়নি।",
    noReportsSubmitted: "এখনও কোনো রিপোর্ট জমা দেননি।",
    tryAnotherKeyword: "অন্য কোনো শব্দ দিয়ে খুঁজুন।",
    reportsAppearHere: "আপনার জমা দেওয়া রিপোর্ট এখানে দেখা যাবে।",
    dateUnavailable: "তারিখ পাওয়া যায়নি",
    tryAgain: "আবার চেষ্টা করুন",
    citizensToday: "আজকের নাগরিক",
    cleanerTomorrow: "আগামীর পরিচ্ছন্নতা",
  },

  // ================= HINDI =================
  hindi: {
    // Sidebar
    dashboard: "डैशबोर्ड",
    myReports: "मेरी रिपोर्ट",
    notifications: "सूचनाएं",
    settings: "सेटिंग्स",
    profile: "प्रोफ़ाइल",
    logout: "लॉग आउट",
    reportIssue: "समस्या दर्ज करें",
    aiAssistant: "एआई सहायक",
    yourVoice: "आपकी आवाज़",
    ourAction: "हमारी कार्रवाई",
    betterTomorrow: "एक बेहतर कल",

    // General
    welcome: "स्वागत है",
    languageRegion: "भाषा और क्षेत्र",

    // Dashboard
    welcomeBack: "वापसी पर स्वागत है, Arja!",
    dashboardSubtitle: "स्वच्छ और सुरक्षित कोलकाता के लिए साथ मिलकर।",
    searchReports: "रिपोर्ट या श्रेणी खोजें...",
    sessionExpired: "आपका सेशन समाप्त हो गया है। कृपया फिर से लॉगिन करें।",
    unableFetchReports: "रिपोर्ट लोड नहीं हो सकीं।",
    somethingWentWrong: "कुछ गलत हो गया।",
    totalReports: "कुल रिपोर्ट",
    allReportsSubmitted: "जमा की गई सभी रिपोर्ट",
    pending: "लंबित",
    waitingForAction: "कार्रवाई की प्रतीक्षा में",
    inProgress: "कार्य जारी",
    currentlyBeingHandled: "वर्तमान में कार्रवाई जारी है",
    resolved: "हल हो गया",
    successfullyResolved: "सफलतापूर्वक हल किया गया",
    seeSomething: "कुछ देखा? हमें बताएं!",
    reportDifference: "आपकी रिपोर्ट समुदाय में वास्तविक बदलाव ला सकती है।",
    reportNewIssue: "नई समस्या दर्ज करें",
    recentReports: "हाल की रिपोर्ट",
    viewAll: "सभी देखें",
    loadingReports: "रिपोर्ट लोड हो रही हैं...",
    noMatchingReports: "कोई मिलती-जुलती रिपोर्ट नहीं मिली।",
    noReportsSubmitted: "अभी तक कोई रिपोर्ट जमा नहीं की गई है।",
    tryAnotherKeyword: "किसी अन्य शब्द से खोजें।",
    reportsAppearHere: "आपकी जमा की गई रिपोर्ट यहां दिखाई देंगी।",
    dateUnavailable: "तारीख उपलब्ध नहीं",
    tryAgain: "फिर से प्रयास करें",
    citizensToday: "आज के नागरिक",
    cleanerTomorrow: "स्वच्छ कल",
  },
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState("english");

  // LOAD SAVED LANGUAGE FROM BACKEND
  useEffect(() => {
    const loadLanguage = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) return;

        const response = await fetch("http://localhost:5000/api/preferences", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const result = await response.json();

        if (
          response.ok &&
          result.preferences?.language &&
          translations[result.preferences.language]
        ) {
          setLanguage(result.preferences.language);
        }
      } catch (error) {
        console.error("Language loading error:", error);
      }
    };

    loadLanguage();
  }, []);

  // CHANGE LANGUAGE
  const changeLanguage = useCallback((newLanguage) => {
    if (translations[newLanguage]) {
      setLanguage(newLanguage);
    }
  }, []);

  // TRANSLATION FUNCTION
  const t = useCallback(
    (key) => {
      return translations[language]?.[key] || translations.english[key] || key;
    },
    [language],
  );

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage: changeLanguage,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }

  return context;
}
