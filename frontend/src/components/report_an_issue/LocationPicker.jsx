import { useState } from "react";
import "leaflet/dist/leaflet.css";
import IssueMap from "./IssueMap";
import { useLanguage } from "../../context/LanguageContext";

function LocationPicker({ location, onLocationChange }) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const { language } = useLanguage();

  const translations = {
    english: {
      placeholder: "Enter location or select on map",
      locating: "Locating...",
      useCurrent: "Use Current Location",
      mapInstruction: "Click on the map to select the issue location.",
      selected: "Selected Location",
      errors: {
        unsupported: "Geolocation is not supported by your browser.",
        denied: "Location permission denied. Please allow location access.",
        unavailable: "Your current location is unavailable. Please try again.",
        timeout: "Location request timed out. Please try again.",
      },
    },

    bengali: {
      placeholder: "অবস্থান লিখুন অথবা মানচিত্রে নির্বাচন করুন",
      locating: "অবস্থান খোঁজা হচ্ছে...",
      useCurrent: "বর্তমান অবস্থান ব্যবহার করুন",
      mapInstruction: "সমস্যার অবস্থান নির্বাচন করতে মানচিত্রে ক্লিক করুন।",
      selected: "নির্বাচিত অবস্থান",
      errors: {
        unsupported: "আপনার ব্রাউজারে Geolocation সমর্থিত নয়।",
        denied:
          "অবস্থানের অনুমতি দেওয়া হয়নি। অনুগ্রহ করে Location Access চালু করুন।",
        unavailable:
          "আপনার বর্তমান অবস্থান পাওয়া যাচ্ছে না। আবার চেষ্টা করুন।",
        timeout: "অবস্থান খুঁজতে সময় শেষ হয়েছে। আবার চেষ্টা করুন।",
      },
    },

    hindi: {
      placeholder: "स्थान दर्ज करें या मानचित्र पर चुनें",
      locating: "स्थान खोजा जा रहा है...",
      useCurrent: "वर्तमान स्थान का उपयोग करें",
      mapInstruction: "समस्या का स्थान चुनने के लिए मानचित्र पर क्लिक करें।",
      selected: "चयनित स्थान",
      errors: {
        unsupported: "आपका ब्राउज़र Geolocation का समर्थन नहीं करता है।",
        denied:
          "स्थान की अनुमति अस्वीकार कर दी गई। कृपया Location Access की अनुमति दें।",
        unavailable:
          "आपका वर्तमान स्थान उपलब्ध नहीं है। कृपया पुनः प्रयास करें।",
        timeout: "स्थान अनुरोध का समय समाप्त हो गया। कृपया पुनः प्रयास करें।",
      },
    },
  };

  const t = translations[language] || translations.english;

  const handleLocationSelect = ({ latitude, longitude }) => {
    onLocationChange(`${latitude.toFixed(6)}, ${longitude.toFixed(6)}`);
    setError("");
  };

  const getCurrentLocation = () => {
    console.log("GET CURRENT LOCATION CLICKED");

    if (!navigator.geolocation) {
      setError(t.errors.unsupported);
      return;
    }

    setIsLoading(true);
    setError("");
    console.log("REQUESTING GPS...");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        console.log("GPS SUCCESS:", position.coords);

        const { latitude, longitude } = position.coords;
        handleLocationSelect({ latitude, longitude });
        setIsLoading(false);
      },
      (geoError) => {
        if (geoError.code === 1) {
          setError(t.errors.denied);
        } else if (geoError.code === 2) {
          setError(t.errors.unavailable);
        } else {
          setError(t.errors.timeout);
        }

        setIsLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      },
    );
  };

  return (
    <div className="space-y-4">
      {/* Location Input and Current Location Button */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg
              className="w-5 h-5 text-slate-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
          </div>

          <input
            type="text"
            value={location}
            onChange={(e) => onLocationChange(e.target.value)}
            placeholder={t.placeholder}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <button
          type="button"
          onClick={getCurrentLocation}
          disabled={isLoading}
          className="px-4 py-3 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-xl hover:bg-emerald-200 dark:hover:bg-emerald-900/50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium whitespace-nowrap"
        >
          {isLoading ? (
            <span className="flex items-center gap-2 justify-center">
              <svg
                className="animate-spin h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              {t.locating}
            </span>
          ) : (
            t.useCurrent
          )}
        </button>
      </div>

      {error && (
        <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
      )}

      {/* Interactive Map */}
      <div>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
          {t.mapInstruction}
        </p>

        <IssueMap onLocationSelect={handleLocationSelect} location={location} />
      </div>

      {/* Selected Coordinates */}
      {location && (
        <div className="flex items-start gap-2 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800">
          <svg
            className="w-5 h-5 text-emerald-600 dark:text-emerald-400 mt-0.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>

          <div>
            <p className="text-sm font-medium text-emerald-800 dark:text-emerald-300">
              {t.selected}
            </p>
            <p className="text-sm text-emerald-700 dark:text-emerald-400 break-all">
              {location}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default LocationPicker;
