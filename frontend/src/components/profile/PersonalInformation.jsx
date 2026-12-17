import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { UserRound, Pencil, X, Save, LoaderCircle } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

function PersonalInformation({
  profile,
  loading,
  onProfileUpdated,
  showToast,
}) {
  const { language } = useLanguage();

  const translations = {
    english: {
      title: "Personal Information",
      cancel: "Cancel",
      edit: "Edit",
      fullName: "Full Name",
      email: "Email Address",
      phone: "Phone Number",
      address: "Address",
      bio: "Bio",
      enter: "Enter",
      bioPlaceholder: "Write something about yourself...",
      loading: "Loading personal information...",
      saving: "Saving...",
      saveChanges: "Save Changes",
      nameRequired: "Name is required.",
      loginAgain: "Please login again.",
      updateFailed: "Failed to update profile.",
      updateSuccess: "Personal information updated successfully!",
    },

    bengali: {
      title: "ব্যক্তিগত তথ্য",
      cancel: "বাতিল",
      edit: "সম্পাদনা",
      fullName: "সম্পূর্ণ নাম",
      email: "ইমেইল ঠিকানা",
      phone: "ফোন নম্বর",
      address: "ঠিকানা",
      bio: "পরিচিতি",
      enter: "লিখুন",
      bioPlaceholder: "নিজের সম্পর্কে কিছু লিখুন...",
      loading: "ব্যক্তিগত তথ্য লোড হচ্ছে...",
      saving: "সংরক্ষণ হচ্ছে...",
      saveChanges: "পরিবর্তন সংরক্ষণ করুন",
      nameRequired: "নাম আবশ্যক।",
      loginAgain: "অনুগ্রহ করে আবার লগইন করুন।",
      updateFailed: "প্রোফাইল আপডেট করা যায়নি।",
      updateSuccess: "ব্যক্তিগত তথ্য সফলভাবে আপডেট হয়েছে!",
    },

    hindi: {
      title: "व्यक्तिगत जानकारी",
      cancel: "रद्द करें",
      edit: "संपादित करें",
      fullName: "पूरा नाम",
      email: "ईमेल पता",
      phone: "फ़ोन नंबर",
      address: "पता",
      bio: "परिचय",
      enter: "दर्ज करें",
      bioPlaceholder: "अपने बारे में कुछ लिखें...",
      loading: "व्यक्तिगत जानकारी लोड हो रही है...",
      saving: "सेव हो रहा है...",
      saveChanges: "बदलाव सेव करें",
      nameRequired: "नाम आवश्यक है।",
      loginAgain: "कृपया फिर से लॉगिन करें।",
      updateFailed: "प्रोफ़ाइल अपडेट नहीं हो सकी।",
      updateSuccess: "व्यक्तिगत जानकारी सफलतापूर्वक अपडेट हुई!",
    },
  };

  const t = translations[language] || translations.english;

  const [searchParams, setSearchParams] = useSearchParams();

  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    bio: "",
  });

  const [originalData, setOriginalData] = useState(null);

  const API_URL = "http://localhost:5000/api/profile";

  // SYNC FORM WITH SHARED PROFILE
  useEffect(() => {
    if (!profile) return;

    const profileData = {
      name: profile.name || "",
      email: profile.email || "",
      phone: profile.phone || "",
      address: profile.address || "",
      bio: profile.bio || "",
    };

    setFormData(profileData);
    setOriginalData(profileData);
  }, [profile]);

  // CHECK EDIT MODE FROM URL
  useEffect(() => {
    if (!loading && searchParams.get("edit") === "true") {
      setIsEditing(true);
    }
  }, [loading, searchParams]);

  // HANDLE INPUT
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // REMOVE EDIT QUERY
  const removeEditQuery = () => {
    const params = new URLSearchParams(searchParams);
    params.delete("edit");

    setSearchParams(params, { replace: true });
  };

  // CANCEL EDITING
  const handleCancel = () => {
    if (originalData) {
      setFormData({ ...originalData });
    }

    setIsEditing(false);
    removeEditQuery();
  };

  // SAVE PROFILE
  const handleSave = async () => {
    if (!formData.name.trim()) {
      showToast(t.nameRequired, "error");
      return;
    }

    try {
      setSaving(true);

      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error(t.loginAgain);
      }

      const response = await fetch(API_URL, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          phone: formData.phone,
          address: formData.address,
          bio: formData.bio,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || t.updateFailed);
      }

      // UPDATE SHARED PROFILE IN PARENT
      onProfileUpdated({
        name: formData.name.trim(),
        phone: formData.phone,
        address: formData.address,
        bio: formData.bio,
      });

      const updatedData = {
        ...formData,
        name: formData.name.trim(),
      };

      setFormData(updatedData);
      setOriginalData(updatedData);

      setIsEditing(false);
      removeEditQuery();

      showToast(t.updateSuccess);
    } catch (error) {
      showToast(error.message, "error");
    } finally {
      setSaving(false);
    }
  };

  // LOADING STATE
  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <LoaderCircle size={16} className="animate-spin" />
          {t.loading}
        </div>
      </div>
    );
  }

  if (!profile) return null;

  const fields = [
    { label: t.fullName, name: "name" },
    { label: t.email, name: "email" },
    { label: t.phone, name: "phone" },
    { label: t.address, name: "address" },
  ];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400">
            <UserRound size={21} strokeWidth={2} />
          </div>

          <h2 className="font-bold text-slate-900 dark:text-white">
            {t.title}
          </h2>
        </div>

        {/* Edit / Cancel Button */}
        <button
          type="button"
          onClick={() => {
            if (isEditing) {
              handleCancel();
            } else {
              setIsEditing(true);
            }
          }}
          className={`flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition ${
            isEditing
              ? "border-red-200 text-red-600 hover:bg-red-50 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950/30"
              : "border-blue-200 text-blue-600 hover:bg-blue-50 dark:border-blue-900 dark:text-blue-400 dark:hover:bg-blue-950/30"
          }`}
        >
          {isEditing ? (
            <>
              <X size={15} />
              {t.cancel}
            </>
          ) : (
            <>
              <Pencil size={15} />
              {t.edit}
            </>
          )}
        </button>
      </div>

      {/* Information Fields */}
      <div className="space-y-4 px-6 py-5">
        {fields.map((field) => (
          <div key={field.name}>
            <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
              {field.label}
            </label>

            <input
              type="text"
              name={field.name}
              value={formData[field.name]}
              onChange={handleChange}
              disabled={!isEditing || field.name === "email"}
              placeholder={`${t.enter} ${field.label.toLowerCase()}`}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none transition focus:border-emerald-500 disabled:cursor-not-allowed disabled:opacity-80 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>
        ))}

        {/* Bio */}
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
            {t.bio}
          </label>

          <textarea
            name="bio"
            value={formData.bio}
            onChange={handleChange}
            disabled={!isEditing}
            rows="3"
            placeholder={t.bioPlaceholder}
            className="w-full resize-none rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none transition focus:border-emerald-500 disabled:cursor-not-allowed disabled:opacity-80 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </div>

        {/* Save Button */}
        {isEditing && (
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? (
              <>
                <LoaderCircle size={16} className="animate-spin" />
                {t.saving}
              </>
            ) : (
              <>
                <Save size={16} />
                {t.saveChanges}
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}

export default PersonalInformation;
