import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Camera, Pencil, LoaderCircle } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

function ProfileCard({ profile, loading, onProfileUpdated, showToast }) {
  const { language } = useLanguage();

  const translations = {
    english: {
      loading: "Loading profile...",
      invalidImage: "Please select a valid image.",
      imageTooLarge: "Image size must be below 5MB.",
      loginAgain: "Please login again.",
      uploadFailed: "Photo upload failed.",
      uploadSuccess: "Profile photo updated successfully!",
      changePhoto: "Change profile photo",
      citizen: "Citizen",
      activeCitizen: "Active Citizen",
      defaultBio: "Clean cities, brighter tomorrows.",
      editProfile: "Edit profile",
    },

    bengali: {
      loading: "প্রোফাইল লোড হচ্ছে...",
      invalidImage: "অনুগ্রহ করে একটি সঠিক ছবি নির্বাচন করুন।",
      imageTooLarge: "ছবির সাইজ 5MB-এর কম হতে হবে।",
      loginAgain: "অনুগ্রহ করে আবার লগইন করুন।",
      uploadFailed: "ছবি আপলোড করা যায়নি।",
      uploadSuccess: "প্রোফাইলের ছবি সফলভাবে আপডেট হয়েছে!",
      changePhoto: "প্রোফাইলের ছবি পরিবর্তন করুন",
      citizen: "নাগরিক",
      activeCitizen: "সক্রিয় নাগরিক",
      defaultBio: "পরিচ্ছন্ন শহর, উজ্জ্বল আগামী।",
      editProfile: "প্রোফাইল সম্পাদনা করুন",
    },

    hindi: {
      loading: "प्रोफ़ाइल लोड हो रही है...",
      invalidImage: "कृपया एक मान्य तस्वीर चुनें।",
      imageTooLarge: "तस्वीर का आकार 5MB से कम होना चाहिए।",
      loginAgain: "कृपया फिर से लॉगिन करें।",
      uploadFailed: "तस्वीर अपलोड नहीं हो सकी।",
      uploadSuccess: "प्रोफ़ाइल तस्वीर सफलतापूर्वक अपडेट हुई!",
      changePhoto: "प्रोफ़ाइल तस्वीर बदलें",
      citizen: "नागरिक",
      activeCitizen: "सक्रिय नागरिक",
      defaultBio: "स्वच्छ शहर, उज्ज्वल भविष्य।",
      editProfile: "प्रोफ़ाइल संपादित करें",
    },
  };

  const t = translations[language] || translations.english;

  const [uploading, setUploading] = useState(false);

  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const API_URL = "http://localhost:5000/api/profile";

  // UPLOAD PROFILE PHOTO
  const handlePhotoChange = async (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      showToast(t.invalidImage, "error");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      showToast(t.imageTooLarge, "error");
      event.target.value = "";
      return;
    }

    try {
      setUploading(true);

      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error(t.loginAgain);
      }

      const formData = new FormData();
      formData.append("profile_image", file);

      const response = await fetch(`${API_URL}/upload-photo`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || t.uploadFailed);
      }

      // UPDATE PARENT PROFILE
      onProfileUpdated({
        profile_image: data.profile_image,
      });

      showToast(t.uploadSuccess);
    } catch (error) {
      console.error("Photo Upload Error:", error.message);
      showToast(error.message, "error");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  };

  // EDIT PROFILE
  const handleEditProfile = () => {
    navigate("/profile?edit=true");
  };

  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <p className="text-sm text-slate-500">{t.loading}</p>
      </div>
    );
  }

  if (!profile) return null;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        {/* Profile Avatar */}
        <div className="relative shrink-0">
          <div className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-full bg-slate-200 text-4xl font-bold text-emerald-700 dark:bg-slate-800 dark:text-emerald-400">
            {profile.profile_image ? (
              <img
                src={`http://localhost:5000/${profile.profile_image}`}
                alt="Profile"
                className="h-full w-full object-cover"
              />
            ) : (
              profile.name?.charAt(0).toUpperCase() || "A"
            )}
          </div>

          {/* Hidden File Input */}
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            className="hidden"
            onChange={handlePhotoChange}
          />

          {/* Change Photo Button */}
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="absolute bottom-1 right-1 flex h-9 w-9 items-center justify-center rounded-full border-4 border-white bg-slate-700 text-white shadow transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-900"
            title={t.changePhoto}
            aria-label={t.changePhoto}
          >
            {uploading ? (
              <LoaderCircle size={17} className="animate-spin" />
            ) : (
              <Camera size={17} strokeWidth={2} />
            )}
          </button>
        </div>

        {/* Profile Details */}
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                {profile.name || t.citizen}
              </h2>

              <span className="mt-2 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                {t.activeCitizen}
              </span>

              <p className="mt-4 text-slate-600 dark:text-slate-400">
                “{profile.bio || t.defaultBio}”
              </p>
            </div>

            {/* Edit Button */}
            <button
              type="button"
              onClick={handleEditProfile}
              className="rounded-xl border border-slate-200 p-2.5 text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              title={t.editProfile}
              aria-label={t.editProfile}
            >
              <Pencil size={18} strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfileCard;
