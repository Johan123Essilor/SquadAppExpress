import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { Camera, Mail, User } from "lucide-react";

const ProfilePage = () => {
  const { authUser, isUpdatingProfile, updateProfile } = useAuthStore();
  const [selectedImg, setSelectedImg] = useState(null);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.readAsDataURL(file);

    reader.onload = async () => {
      const base64Image = reader.result;
      setSelectedImg(base64Image);
      await updateProfile({ profilePic: base64Image });
    };
  };

  return (
    <div className="min-h-screen bg-white pt-20">
      <div className="max-w-2xl mx-auto p-4 py-8">
        <div className="rounded-xl p-6 space-y-8 border border-gray-300 bg-white shadow-sm">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900">Profile</h1>
            <p className="mt-2 text-[#9E9FA4]">Your profile information</p>
          </div>

          {/* avatar upload section */}
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <img
                src={selectedImg || authUser?.profilePic || "/avatar.png"}
                alt="Profile"
                className="size-32 rounded-full object-cover border-4 border-white shadow-lg"
              />
              <label
                htmlFor="avatar-upload"
                className={`
                  absolute bottom-0 right-0 
                  bg-gradient-to-r from-[#F8A177] via-[#F5957D] to-[#F7938F] hover:from-[#F8A177]/90 hover:via-[#F5957D]/90 hover:to-[#F7938F]/90
                  p-2 rounded-full cursor-pointer shadow-md
                  transition-all duration-200 hover:scale-105
                  ${isUpdatingProfile ? "animate-pulse pointer-events-none opacity-80" : ""}
                `}
              >
                <Camera className="w-5 h-5 text-white" />
                <input
                  type="file"
                  id="avatar-upload"
                  className="hidden"
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={isUpdatingProfile}
                />
              </label>
            </div>
            <p className={`text-sm ${isUpdatingProfile ? "text-[#F5957D]" : "text-[#9E9FA4]"}`}>
              {isUpdatingProfile ? "Uploading..." : "Click the camera icon to update your photo"}
            </p>
          </div>

          <div className="space-y-6">
            <div className="space-y-1.5">
              <div className="text-sm text-[#9E9FA4] flex items-center gap-2">
                <User className="w-4 h-4" />
                Full Name
              </div>
              <div className="px-4 py-2.5 bg-gray-50 rounded-lg border border-gray-300 text-gray-900">
                {authUser?.fullName || "Not available"}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-sm text-[#9E9FA4] flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email Address
              </div>
              <div className="px-4 py-2.5 bg-gray-50 rounded-lg border border-gray-300 text-gray-900">
                {authUser?.email || "Not available"}
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-xl p-6 border border-gray-300 bg-white">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Account Information</h2>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between py-2 border-b border-gray-200">
                <span className="text-[#9E9FA4]">Member Since</span>
                <span className="text-gray-900">
                  {authUser?.createdAt ? authUser.createdAt.split("T")[0] : "N/A"}
                </span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-[#9E9FA4]">Account Status</span>
                <span className="text-green-600 font-medium">Active</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;