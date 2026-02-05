import { useState } from "react";
import { AuthBase } from "../../api/authBase";
import { toast } from "react-toastify";
import { AxiosError } from "axios";
import useGlobalContext from "../../hooks/globalContext";
import { FiUser, FiMail, FiMapPin, FiSave } from "react-icons/fi";

export default function Profile() {
  const { state, dispatch } = useGlobalContext();

  const [profile, setProfile] = useState({
    name: state?.user?.name,
    email: state?.user?.email,
    location: state?.user?.location,
  });

  const [updating, setUpdating] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfile({ ...profile, [name]: value });
  };

  const updateProfile = async () => {
    const { name, email, location } = profile;
    if (Object.values({ name, email, location }).some((field) => !field)) {
      toast.error("All fields are required");
      return false;
    }

    try {
      setUpdating(true);
      const response = await AuthBase.patch("/user/update", profile);
      const data = response.data;
      
      if (response.status === 200) {
        toast.success("Profile updated successfully!");
        dispatch({
          type: "GetCurrentUser",
          payload: { user: data.user },
        });
      }
    } catch (err) {
      const error = err as AxiosError;
      if (!error.response) {
        toast.error(
          "Network Error: Please check your internet connection and refresh."
        );
      } else {
        toast.error("Failed to update profile. Please try again");
      }
      console.error(error);
    } finally {
      setUpdating(false);
    }
  };

  return (
    <main className="w-full max-w-4xl mx-auto px-4 pt-24 pb-12">
      <div className="card">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-neutral-900 mb-2">
            Profile Settings
          </h1>
          <p className="text-neutral-600">
            Update your profile information to keep your account current
          </p>
        </div>

        {/* Avatar Section */}
        <div className="mb-8 pb-8 border-b border-neutral-200">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-400 rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-md">
              {profile.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-xl font-semibold text-neutral-900">
                {profile.name}
              </h2>
              <p className="text-neutral-600">{profile.email}</p>
            </div>
          </div>
        </div>

        {/* Form */}
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Name */}
            <div className="md:col-span-1">
              <label htmlFor="name" className="block text-sm font-semibold text-neutral-700 mb-2">
                Full Name
              </label>
              <div className="relative">
                <div className="absolute left-4 top-4 text-neutral-400">
                  <FiUser size={20} />
                </div>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={profile.name}
                  onChange={handleInputChange}
                  required
                  className="w-full pl-12 pr-4 py-3 border border-neutral-300 rounded-lg bg-white text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                />
              </div>
            </div>

            {/* Location */}
            <div className="md:col-span-1">
              <label htmlFor="location" className="block text-sm font-semibold text-neutral-700 mb-2">
                Location
              </label>
              <div className="relative">
                <div className="absolute left-4 top-4 text-neutral-400">
                  <FiMapPin size={20} />
                </div>
                <input
                  type="text"
                  id="location"
                  name="location"
                  onChange={handleInputChange}
                  value={profile.location || ""}
                  placeholder="e.g. San Francisco, CA"
                  className="w-full pl-12 pr-4 py-3 border border-neutral-300 rounded-lg bg-white text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                />
              </div>
            </div>

            {/* Email - Full Width */}
            <div className="md:col-span-2">
              <label htmlFor="email" className="block text-sm font-semibold text-neutral-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute left-4 top-4 text-neutral-400">
                  <FiMail size={20} />
                </div>
                <input
                  type="email"
                  id="email"
                  onChange={handleInputChange}
                  name="email"
                  value={profile.email}
                  required
                  className="w-full pl-12 pr-4 py-3 border border-neutral-300 rounded-lg bg-white text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                />
              </div>
              <p className="text-sm text-neutral-500 mt-2">
                This email is associated with your account
              </p>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex gap-4 pt-6 border-t border-neutral-200">
            <button
              type="button"
              onClick={updateProfile}
              disabled={updating}
              className="btn-primary flex items-center justify-center gap-2 px-8 py-3 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {updating ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Saving...
                </>
              ) : (
                <>
                  <FiSave size={18} />
                  Save Changes
                </>
              )}
            </button>
          </div>
        </form>

        {/* Info Box */}
        <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800">
            <strong>Note:</strong> Your profile information helps employers and recruiters better understand your qualifications. Keep it up to date!
          </p>
        </div>
      </div>
    </main>
  );
}
