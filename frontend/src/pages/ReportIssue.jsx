import { useState, useEffect, useCallback, useRef } from "react";
import { Link } from "react-router-dom";
import {
  FileText,
  Sparkles,
  ChevronRight,
  Send,
  ShieldCheck,
  LoaderCircle,
  CheckCircle2,
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import ImageUploader from "../components/report_an_issue/ImageUploader";
import LocationPicker from "../components/report_an_issue/LocationPicker";
import AISuggestion from "../components/report_an_issue/AISuggestion";
import DuplicateIssues from "../components/report_an_issue/DuplicateIssues";
import { useLanguage } from "../context/LanguageContext.jsx";

// ----------------------------------
// LANGUAGE TRANSLATIONS
// ----------------------------------

const translations = {
  english: {
    home: "Home",
    pageTitle: "Report an Issue",
    pageDescription:
      "Describe the issue in your area and let AI suggest the best category.",
    promo: "Small reports make big changes.",
    issueDetails: "Issue Details",
    title: "Title",
    titlePlaceholder: "Describe the issue briefly",
    description: "Description",
    descriptionPlaceholder: "Describe the issue in detail...",
    category: "Category (Optional)",
    selectCategory: "Select a category",
    priority: "Priority (Optional)",
    selectPriority: "Select priority",
    addImages: "Add Images (Optional)",
    location: "Location",
    submit: "Submit Report",
    submitting: "Submitting...",
    footer:
      "Your report will be reviewed and shared with the concerned authority.",
    aiSuggestion: "AI Suggestion",
    aiLoading: "Analyzing your issue...",
    aiStart: "Start typing to get suggestions",
    successTitle: "Report Submitted Successfully!",
    secureReport: "Your report is secure and will be processed",
    backDashboard: "Back to Dashboard",
    anotherIssue: "Report Another Issue",

    roadPothole: "Road / Pothole",
    streetLight: "Street Light",
    garbage: "Garbage",
    waterSupply: "Water Supply",
    others: "Others",

    low: "Low",
    medium: "Medium",
    high: "High",
    critical: "Critical",

    titleRequired: "Title is required",
    titleMin: "Title must be at least 5 characters",
    titleMax: "Title must be 100 characters or less",
    descriptionRequired: "Description is required",
    descriptionMin: "Description must be at least 20 characters",
    descriptionMax: "Description must be 500 characters or less",
    locationRequired: "Location is required",
    maxImages: "You can upload a maximum of 5 images.",
    sessionExpired: "Your session has expired. Please log in again.",
    submitError: "Unable to submit your report.",
    missingReportId:
      "The report was created, but the server did not return its ID.",
    imageUploadFailed: "was saved, but image upload failed:",
    imageUploadRetry: "Please try uploading images again.",
    submitted:
      "submitted successfully! It will be reviewed by the concerned authority.",
    unexpectedError: "Something went wrong while submitting the report.",

    reasonDefault:
      "The description does not clearly match one of the supported issue categories.",
    reasonRoad:
      "The complaint describes a pothole or damaged road surface that may create a safety risk for commuters.",
    reasonStreetLight:
      "The complaint is about street lighting, which can affect visibility and public safety at night.",
    reasonGarbage:
      "The complaint describes a waste management issue that may create unhygienic conditions and affect public health.",
    reasonWater:
      "The complaint concerns water supply or pipeline problems that can affect residents' daily needs.",
  },

  bengali: {
    home: "হোম",
    pageTitle: "সমস্যা জানান",
    pageDescription:
      "আপনার এলাকার সমস্যাটি বর্ণনা করুন এবং AI-কে উপযুক্ত ক্যাটাগরি সাজেস্ট করতে দিন।",
    promo: "ছোট রিপোর্টই বড় পরিবর্তন আনে।",
    issueDetails: "সমস্যার বিবরণ",
    title: "শিরোনাম",
    titlePlaceholder: "সমস্যাটি সংক্ষেপে লিখুন",
    description: "বিস্তারিত বিবরণ",
    descriptionPlaceholder: "সমস্যাটি বিস্তারিতভাবে লিখুন...",
    category: "ক্যাটাগরি (ঐচ্ছিক)",
    selectCategory: "ক্যাটাগরি নির্বাচন করুন",
    priority: "গুরুত্ব (ঐচ্ছিক)",
    selectPriority: "গুরুত্ব নির্বাচন করুন",
    addImages: "ছবি যোগ করুন (ঐচ্ছিক)",
    location: "অবস্থান",
    submit: "রিপোর্ট জমা দিন",
    submitting: "জমা হচ্ছে...",
    footer:
      "আপনার রিপোর্টটি পর্যালোচনা করে সংশ্লিষ্ট কর্তৃপক্ষের কাছে পাঠানো হবে।",
    aiSuggestion: "AI-এর পরামর্শ",
    aiLoading: "আপনার সমস্যাটি বিশ্লেষণ করা হচ্ছে...",
    aiStart: "পরামর্শ পেতে লেখা শুরু করুন",
    successTitle: "রিপোর্ট সফলভাবে জমা হয়েছে!",
    secureReport: "আপনার রিপোর্টটি সুরক্ষিত এবং প্রক্রিয়াকরণ করা হবে",
    backDashboard: "ড্যাশবোর্ডে ফিরে যান",
    anotherIssue: "আরেকটি সমস্যা জানান",

    roadPothole: "রাস্তা / গর্ত",
    streetLight: "রাস্তার আলো",
    garbage: "আবর্জনা",
    waterSupply: "জল সরবরাহ",
    others: "অন্যান্য",

    low: "কম",
    medium: "মাঝারি",
    high: "বেশি",
    critical: "অত্যন্ত জরুরি",

    titleRequired: "শিরোনাম লিখুন",
    titleMin: "শিরোনামে কমপক্ষে ৫টি অক্ষর থাকতে হবে",
    titleMax: "শিরোনাম সর্বোচ্চ ১০০ অক্ষরের হতে পারে",
    descriptionRequired: "সমস্যার বিবরণ লিখুন",
    descriptionMin: "বিবরণে কমপক্ষে ২০টি অক্ষর থাকতে হবে",
    descriptionMax: "বিবরণ সর্বোচ্চ ৫০০ অক্ষরের হতে পারে",
    locationRequired: "অবস্থান উল্লেখ করুন",
    maxImages: "সর্বোচ্চ ৫টি ছবি আপলোড করতে পারবেন।",
    sessionExpired: "আপনার সেশনের মেয়াদ শেষ। আবার লগইন করুন।",
    submitError: "আপনার রিপোর্ট জমা দেওয়া সম্ভব হয়নি।",
    missingReportId:
      "রিপোর্ট তৈরি হয়েছে, কিন্তু সার্ভার থেকে রিপোর্টের ID পাওয়া যায়নি।",
    imageUploadFailed: "সংরক্ষিত হয়েছে, কিন্তু ছবি আপলোড ব্যর্থ হয়েছে:",
    imageUploadRetry: "অনুগ্রহ করে আবার ছবি আপলোড করার চেষ্টা করুন।",
    submitted: "সফলভাবে জমা হয়েছে! এটি সংশ্লিষ্ট কর্তৃপক্ষ পর্যালোচনা করবে।",
    unexpectedError: "রিপোর্ট জমা দেওয়ার সময় একটি সমস্যা হয়েছে।",

    reasonDefault:
      "বিবরণটি সমর্থিত কোনো সমস্যার ক্যাটাগরির সঙ্গে স্পষ্টভাবে মেলেনি।",
    reasonRoad:
      "অভিযোগে রাস্তার গর্ত বা ক্ষতিগ্রস্ত রাস্তার কথা বলা হয়েছে, যা যাতায়াতকারীদের নিরাপত্তার ঝুঁকি তৈরি করতে পারে।",
    reasonStreetLight:
      "অভিযোগটি রাস্তার আলোর সমস্যা সম্পর্কিত, যা রাতে দৃশ্যমানতা ও জননিরাপত্তাকে প্রভাবিত করতে পারে।",
    reasonGarbage:
      "অভিযোগটি বর্জ্য ব্যবস্থাপনার সমস্যা সম্পর্কিত, যা অস্বাস্থ্যকর পরিবেশ ও জনস্বাস্থ্যের ক্ষতি করতে পারে।",
    reasonWater:
      "অভিযোগটি জল সরবরাহ বা পাইপলাইনের সমস্যা সম্পর্কিত, যা বাসিন্দাদের দৈনন্দিন প্রয়োজনকে প্রভাবিত করতে পারে।",
  },

  hindi: {
    home: "होम",
    pageTitle: "समस्या दर्ज करें",
    pageDescription:
      "अपने क्षेत्र की समस्या बताएं और AI को सही श्रेणी सुझाने दें।",
    promo: "छोटी शिकायतें बड़े बदलाव लाती हैं।",
    issueDetails: "समस्या का विवरण",
    title: "शीर्षक",
    titlePlaceholder: "समस्या को संक्षेप में बताएं",
    description: "विवरण",
    descriptionPlaceholder: "समस्या का विस्तार से वर्णन करें...",
    category: "श्रेणी (वैकल्पिक)",
    selectCategory: "श्रेणी चुनें",
    priority: "प्राथमिकता (वैकल्पिक)",
    selectPriority: "प्राथमिकता चुनें",
    addImages: "तस्वीरें जोड़ें (वैकल्पिक)",
    location: "स्थान",
    submit: "रिपोर्ट जमा करें",
    submitting: "जमा हो रहा है...",
    footer: "आपकी रिपोर्ट की समीक्षा करके संबंधित अधिकारी को भेजा जाएगा।",
    aiSuggestion: "AI सुझाव",
    aiLoading: "आपकी समस्या का विश्लेषण किया जा रहा है...",
    aiStart: "सुझाव पाने के लिए लिखना शुरू करें",
    successTitle: "रिपोर्ट सफलतापूर्वक जमा हो गई!",
    secureReport: "आपकी रिपोर्ट सुरक्षित है और उस पर कार्रवाई की जाएगी",
    backDashboard: "डैशबोर्ड पर वापस जाएं",
    anotherIssue: "एक और समस्या दर्ज करें",

    roadPothole: "सड़क / गड्ढा",
    streetLight: "स्ट्रीट लाइट",
    garbage: "कचरा",
    waterSupply: "जल आपूर्ति",
    others: "अन्य",

    low: "कम",
    medium: "मध्यम",
    high: "उच्च",
    critical: "अत्यंत गंभीर",

    titleRequired: "शीर्षक आवश्यक है",
    titleMin: "शीर्षक कम से कम 5 अक्षरों का होना चाहिए",
    titleMax: "शीर्षक अधिकतम 100 अक्षरों का हो सकता है",
    descriptionRequired: "विवरण आवश्यक है",
    descriptionMin: "विवरण कम से कम 20 अक्षरों का होना चाहिए",
    descriptionMax: "विवरण अधिकतम 500 अक्षरों का हो सकता है",
    locationRequired: "स्थान आवश्यक है",
    maxImages: "आप अधिकतम 5 तस्वीरें अपलोड कर सकते हैं।",
    sessionExpired: "आपका सेशन समाप्त हो गया है। कृपया फिर से लॉगिन करें।",
    submitError: "आपकी रिपोर्ट जमा नहीं हो सकी।",
    missingReportId: "रिपोर्ट बन गई, लेकिन सर्वर ने उसकी ID नहीं भेजी।",
    imageUploadFailed: "सेव हो गई, लेकिन तस्वीर अपलोड नहीं हो सकी:",
    imageUploadRetry: "कृपया फिर से तस्वीरें अपलोड करने का प्रयास करें।",
    submitted: "सफलतापूर्वक जमा हो गई! संबंधित अधिकारी इसकी समीक्षा करेंगे।",
    unexpectedError: "रिपोर्ट जमा करते समय कुछ गलत हो गया।",

    reasonDefault:
      "विवरण किसी समर्थित समस्या श्रेणी से स्पष्ट रूप से मेल नहीं खाता।",
    reasonRoad:
      "शिकायत में सड़क के गड्ढे या क्षतिग्रस्त सड़क का उल्लेख है, जिससे यात्रियों की सुरक्षा को खतरा हो सकता है।",
    reasonStreetLight:
      "शिकायत स्ट्रीट लाइट से संबंधित है, जो रात में दृश्यता और सार्वजनिक सुरक्षा को प्रभावित कर सकती है।",
    reasonGarbage:
      "शिकायत कचरा प्रबंधन से संबंधित है, जिससे अस्वच्छ स्थिति और सार्वजनिक स्वास्थ्य पर असर पड़ सकता है।",
    reasonWater:
      "शिकायत जल आपूर्ति या पाइपलाइन की समस्या से संबंधित है, जो निवासियों की दैनिक जरूरतों को प्रभावित कर सकती है।",
  },
};

function ReportIssue() {
  const { language } = useLanguage();
  const currentLanguage = translations[language] || translations.english;

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    priority: "",
    location: "",
  });

  const [images, setImages] = useState([]);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");

  const [aiSuggestion, setAiSuggestion] = useState(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const aiTimerRef = useRef(null);

  // Categories supported by backend
  // Backend values remain English
  const categories = [
    "Road / Pothole",
    "Street Light",
    "Garbage",
    "Water Supply",
    "Others",
  ];

  const priorities = ["Low", "Medium", "High", "Critical"];

  const categoryLabels = {
    "Road / Pothole": currentLanguage.roadPothole,
    "Street Light": currentLanguage.streetLight,
    Garbage: currentLanguage.garbage,
    "Water Supply": currentLanguage.waterSupply,
    Others: currentLanguage.others,
  };

  const priorityLabels = {
    Low: currentLanguage.low,
    Medium: currentLanguage.medium,
    High: currentLanguage.high,
    Critical: currentLanguage.critical,
  };

  // Temporary duplicate data
  const mockDuplicates = [
    {
      id: 1,
      title: "Pothole near college",
      location: "College Road, Kolkata",
      status: "In Progress",
      time: "2 days ago",
      icon: "🕳️",
    },
    {
      id: 2,
      title: "Damaged road near main gate",
      location: "College Road, Kolkata",
      status: "Pending",
      time: "5 days ago",
      icon: "🛣️",
    },
  ];

  // ----------------------------------
  // AI SUGGESTION LOGIC
  // ----------------------------------

  const generateAISuggestion = useCallback(
    (title, description) => {
      const text = `${title} ${description}`.toLowerCase();

      let category = "Others";
      let categoryConfidence = 50;
      let priority = "Medium";
      let priorityConfidence = 50;

      let reasoning = currentLanguage.reasonDefault;

      // Road / Pothole
      if (
        /\b(pothole|potholes|road damage|damaged road|broken road|road surface)\b/.test(
          text,
        )
      ) {
        category = "Road / Pothole";
        categoryConfidence = 92;
        priority = "High";
        priorityConfidence = 87;
        reasoning = currentLanguage.reasonRoad;
      }

      // Street Light
      else if (
        /\b(street lights?|streetlights?|street lamps?|lamp posts?|lighting system)\b/.test(
          text,
        )
      ) {
        category = "Street Light";
        categoryConfidence = 90;
        priority = "High";
        priorityConfidence = 85;
        reasoning = currentLanguage.reasonStreetLight;
      }

      // Garbage
      else if (
        /\b(garbage|waste|trash|rubbish|dustbin|dumping|waste collection|overflowing bin)\b/.test(
          text,
        )
      ) {
        category = "Garbage";
        categoryConfidence = 90;
        priority = "Medium";
        priorityConfidence = 80;
        reasoning = currentLanguage.reasonGarbage;
      }

      // Water Supply
      else if (
        /\b(water supply|water shortage|water disruption|no water|water leakage|water leak|broken pipe|pipeline leak|contaminated water)\b/.test(
          text,
        )
      ) {
        category = "Water Supply";
        categoryConfidence = 88;
        priority = "High";
        priorityConfidence = 85;
        reasoning = currentLanguage.reasonWater;
      }

      setAiSuggestion({
        category,
        categoryConfidence,
        priority,
        priorityConfidence,
        reasoning,
      });
    },
    [currentLanguage],
  );

  // Generate suggestion when title or description changes
  useEffect(() => {
    if (aiTimerRef.current) {
      clearTimeout(aiTimerRef.current);
    }

    if (!formData.title.trim() && !formData.description.trim()) {
      setAiSuggestion(null);
      setIsAiLoading(false);
      return undefined;
    }

    setAiSuggestion(null);
    setIsAiLoading(true);

    aiTimerRef.current = setTimeout(() => {
      generateAISuggestion(formData.title, formData.description);
      setIsAiLoading(false);
    }, 500);

    return () => {
      if (aiTimerRef.current) {
        clearTimeout(aiTimerRef.current);
      }
    };
  }, [formData.title, formData.description, generateAISuggestion]);

  // ----------------------------------
  // HANDLE FORM CHANGES
  // ----------------------------------

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name] || errors.general) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
        general: "",
      }));
    }
  };

  // ----------------------------------
  // FORM VALIDATION
  // ----------------------------------

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = currentLanguage.titleRequired;
    } else if (formData.title.trim().length < 5) {
      newErrors.title = currentLanguage.titleMin;
    } else if (formData.title.trim().length > 100) {
      newErrors.title = currentLanguage.titleMax;
    }

    if (!formData.description.trim()) {
      newErrors.description = currentLanguage.descriptionRequired;
    } else if (formData.description.trim().length < 20) {
      newErrors.description = currentLanguage.descriptionMin;
    } else if (formData.description.trim().length > 500) {
      newErrors.description = currentLanguage.descriptionMax;
    }

    if (!formData.location.trim()) {
      newErrors.location = currentLanguage.locationRequired;
    }

    if (images.length > 5) {
      newErrors.images = currentLanguage.maxImages;
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // ----------------------------------
  // SUBMIT REPORT TO BACKEND
  // ----------------------------------

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const token = localStorage.getItem("token");

    if (!token) {
      setErrors({
        general: currentLanguage.sessionExpired,
      });
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    let latitude = null;
    let longitude = null;

    // Extract coordinates from LocationPicker
    const coordinateMatch = formData.location
      .trim()
      .match(/^\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*$/);

    if (coordinateMatch) {
      const parsedLatitude = Number(coordinateMatch[1]);
      const parsedLongitude = Number(coordinateMatch[2]);

      if (
        Number.isFinite(parsedLatitude) &&
        Number.isFinite(parsedLongitude) &&
        parsedLatitude >= -90 &&
        parsedLatitude <= 90 &&
        parsedLongitude >= -180 &&
        parsedLongitude <= 180
      ) {
        latitude = parsedLatitude;
        longitude = parsedLongitude;
      }
    }

    try {
      // STEP 1: Create report
      const reportResponse = await fetch("http://localhost:5000/api/reports", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: formData.title.trim(),
          description: formData.description.trim(),
          category: formData.category || "Others",
          priority: formData.priority || "Medium",
          location: formData.location.trim(),
          latitude,
          longitude,
        }),
      });

      const reportData = await reportResponse.json().catch(() => ({}));

      if (!reportResponse.ok) {
        throw new Error(reportData.message || currentLanguage.submitError);
      }

      const reportId = reportData.report?.id;

      if (!reportId) {
        throw new Error(currentLanguage.missingReportId);
      }

      // STEP 2: Upload images
      const selectedImages = images.filter((image) => image.file);

      if (selectedImages.length > 0) {
        const imageFormData = new FormData();

        selectedImages.forEach((image) => {
          imageFormData.append("images", image.file);
        });

        const imageResponse = await fetch(
          `http://localhost:5000/api/reports/${reportId}/images`,
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${token}`,
            },
            body: imageFormData,
          },
        );

        const imageData = await imageResponse.json().catch(() => ({}));

        if (!imageResponse.ok) {
          setSubmitMessage(
            `Report #${reportId} ${currentLanguage.imageUploadFailed} ${
              imageData.message || currentLanguage.imageUploadRetry
            }`,
          );

          setSubmitSuccess(true);
          return;
        }
      }

      // STEP 3: Success
      setSubmitMessage(`Report #${reportId} ${currentLanguage.submitted}`);

      setSubmitSuccess(true);
    } catch (error) {
      console.error("Report Submission Error:", error);

      setErrors({
        general: error.message || currentLanguage.unexpectedError,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // ----------------------------------
  // APPLY AI SUGGESTION
  // ----------------------------------

  const handleApplySuggestion = useCallback(() => {
    if (!aiSuggestion) return;

    setFormData((prev) => ({
      ...prev,
      category: aiSuggestion.category,
      priority: aiSuggestion.priority,
    }));
  }, [aiSuggestion]);

  // ----------------------------------
  // RESET FORM
  // ----------------------------------

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      category: "",
      priority: "",
      location: "",
    });

    setImages([]);
    setErrors({});
    setAiSuggestion(null);
    setIsAiLoading(false);
    setSubmitMessage("");
    setSubmitSuccess(false);
  };

  // ----------------------------------
  // SUCCESS SCREEN
  // ----------------------------------

  if (submitSuccess) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
        <div className="flex">
          <Sidebar />

          <main className="flex-1 p-4 sm:p-6 lg:p-8 lg:ml-0">
            <div className="max-w-4xl mx-auto">
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg text-center">
                <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2
                    size={34}
                    className="text-emerald-600 dark:text-emerald-400"
                  />
                </div>

                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                  {currentLanguage.successTitle}
                </h2>

                <p className="text-slate-600 dark:text-slate-400 mb-6">
                  {submitMessage}
                </p>

                <div className="flex items-center justify-center gap-2 text-slate-500 dark:text-slate-400 text-sm mb-6">
                  <ShieldCheck size={18} />
                  {currentLanguage.secureReport}
                </div>

                <div className="flex flex-wrap gap-4 justify-center">
                  <Link
                    to="/dashboard"
                    className="px-6 py-3 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-700 transition-colors"
                  >
                    {currentLanguage.backDashboard}
                  </Link>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-6 py-3 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 rounded-xl font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                  >
                    {currentLanguage.anotherIssue}
                  </button>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  }

  // ----------------------------------
  // MAIN REPORT FORM
  // ----------------------------------

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="flex">
        <Sidebar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 lg:ml-0">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Header */}
            <DashboardHeader />

            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm">
              <Link
                to="/dashboard"
                className="text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400"
              >
                {currentLanguage.home}
              </Link>

              <ChevronRight size={16} className="text-slate-400" />

              <span className="text-slate-900 dark:text-white font-medium">
                {currentLanguage.pageTitle}
              </span>
            </nav>

            {/* Page Title */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                  {currentLanguage.pageTitle}
                </h1>

                <p className="text-slate-600 dark:text-slate-400 mt-1">
                  {currentLanguage.pageDescription}
                </p>
              </div>

              <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-xl px-4 py-3 border border-emerald-200 dark:border-emerald-800">
                <p className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-medium text-sm">
                  <Sparkles size={17} />
                  {currentLanguage.promo}
                </p>
              </div>
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="w-8 h-8 bg-emerald-100 dark:bg-emerald-900/50 rounded-lg flex items-center justify-center">
                      <FileText
                        size={18}
                        className="text-emerald-600 dark:text-emerald-400"
                      />
                    </div>

                    <h2 className="font-semibold text-slate-900 dark:text-white">
                      {currentLanguage.issueDetails}
                    </h2>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* General Error */}
                    {errors.general && (
                      <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400">
                        {errors.general}
                      </div>
                    )}

                    {/* Title */}
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        {currentLanguage.title}{" "}
                        <span className="text-red-500">*</span>
                      </label>

                      <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder={currentLanguage.titlePlaceholder}
                        maxLength={100}
                        className={`w-full px-4 py-3 rounded-xl border ${
                          errors.title
                            ? "border-red-500 focus:ring-red-500 focus:border-red-500"
                            : "border-slate-200 dark:border-slate-700 focus:ring-emerald-500 focus:border-emerald-500"
                        } bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 transition-all`}
                      />

                      <div className="flex justify-between mt-1">
                        {errors.title && (
                          <p className="text-sm text-red-600 dark:text-red-400">
                            {errors.title}
                          </p>
                        )}

                        <p className="text-sm text-slate-500 dark:text-slate-400 ml-auto">
                          {formData.title.length}/100
                        </p>
                      </div>
                    </div>

                    {/* Description */}
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        {currentLanguage.description}{" "}
                        <span className="text-red-500">*</span>
                      </label>

                      <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder={currentLanguage.descriptionPlaceholder}
                        rows={4}
                        maxLength={500}
                        className={`w-full px-4 py-3 rounded-xl border ${
                          errors.description
                            ? "border-red-500 focus:ring-red-500 focus:border-red-500"
                            : "border-slate-200 dark:border-slate-700 focus:ring-emerald-500 focus:border-emerald-500"
                        } bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 transition-all resize-none`}
                      />

                      <div className="flex justify-between mt-1">
                        {errors.description && (
                          <p className="text-sm text-red-600 dark:text-red-400">
                            {errors.description}
                          </p>
                        )}

                        <p className="text-sm text-slate-500 dark:text-slate-400 ml-auto">
                          {formData.description.length}/500
                        </p>
                      </div>
                    </div>

                    {/* Category */}
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        {currentLanguage.category}
                      </label>

                      <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                      >
                        <option value="">
                          {currentLanguage.selectCategory}
                        </option>

                        {categories.map((cat) => (
                          <option key={cat} value={cat}>
                            {categoryLabels[cat]}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Priority */}
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        {currentLanguage.priority}
                      </label>

                      <select
                        name="priority"
                        value={formData.priority}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                      >
                        <option value="">
                          {currentLanguage.selectPriority}
                        </option>

                        {priorities.map((prio) => (
                          <option key={prio} value={prio}>
                            {priorityLabels[prio]}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Image Upload */}
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        {currentLanguage.addImages}
                      </label>

                      <ImageUploader
                        images={images}
                        onImagesChange={setImages}
                      />

                      {errors.images && (
                        <p className="mt-2 text-sm text-red-600 dark:text-red-400">
                          {errors.images}
                        </p>
                      )}
                    </div>

                    {/* Location */}
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        {currentLanguage.location}{" "}
                        <span className="text-red-500">*</span>
                      </label>

                      <LocationPicker
                        location={formData.location}
                        onLocationChange={(value) =>
                          setFormData((prev) => ({
                            ...prev,
                            location: value,
                          }))
                        }
                      />

                      {errors.location && (
                        <p className="text-sm text-red-600 dark:text-red-400">
                          {errors.location}
                        </p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <LoaderCircle className="animate-spin" size={20} />
                          {currentLanguage.submitting}
                        </>
                      ) : (
                        <>
                          {currentLanguage.submit}
                          <Send size={20} />
                        </>
                      )}
                    </button>

                    <div className="flex items-center justify-center gap-2 text-slate-500 dark:text-slate-400 text-sm">
                      <ShieldCheck size={17} />
                      {currentLanguage.footer}
                    </div>
                  </form>
                </div>
              </div>

              {/* Right Column - AI and Duplicates */}
              <div className="space-y-6">
                {/* AI Suggestion */}
                {isAiLoading ? (
                  <div className="bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-2xl p-6 border border-purple-200 dark:border-purple-800">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/50 rounded-lg flex items-center justify-center">
                        <Sparkles
                          size={18}
                          className="text-purple-600 dark:text-purple-400"
                        />
                      </div>

                      <h3 className="font-semibold text-slate-900 dark:text-white">
                        {currentLanguage.aiSuggestion}
                      </h3>
                    </div>

                    <div className="flex items-center justify-center py-8">
                      <LoaderCircle
                        size={32}
                        className="animate-spin text-purple-600 dark:text-purple-400"
                      />
                    </div>
                  </div>
                ) : aiSuggestion ? (
                  <AISuggestion
                    suggestion={aiSuggestion}
                    onApplySuggestion={handleApplySuggestion}
                  />
                ) : (
                  <div className="bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-2xl p-6 border border-purple-200 dark:border-purple-800">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/50 rounded-lg flex items-center justify-center">
                        <Sparkles
                          size={18}
                          className="text-purple-600 dark:text-purple-400"
                        />
                      </div>

                      <div>
                        <h3 className="font-semibold text-slate-900 dark:text-white">
                          {currentLanguage.aiSuggestion}
                        </h3>

                        <p className="text-xs text-slate-600 dark:text-slate-400">
                          {currentLanguage.aiStart}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Duplicate Issues */}
                <DuplicateIssues duplicates={mockDuplicates} />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default ReportIssue;
