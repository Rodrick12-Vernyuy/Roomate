import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../provider/AuthContext";
import { User, Mail, Camera, Save, Edit2, FileText } from "lucide-react";
import toast from "react-hot-toast";

const Profile = () => {
  const { user, manageProfile } = useContext(AuthContext);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    displayName: user?.displayName || "",
    photoURL: user?.photoURL || "",
    bio: "",
  });
  const [loading, setLoading] = useState(false);

  // Load bio from localStorage on component mount
  useEffect(() => {
    if (user?.uid) {
      const savedBio = localStorage.getItem(`user_bio_${user.uid}`);
      if (savedBio) {
        setFormData((prev) => ({
          ...prev,
          bio: savedBio,
        }));
      }
    }
  }, [user?.uid]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.displayName.trim()) {
      toast.error("Display name cannot be empty");
      return;
    }

    setLoading(true);
    try {
      await manageProfile(formData.displayName, formData.photoURL);
      
      // Save bio to localStorage
      if (user?.uid) {
        localStorage.setItem(`user_bio_${user.uid}`, formData.bio);
      }
      
      toast.success("Profile updated successfully!");
      setIsEditing(false);
    } catch (error) {
      console.error("Profile update error:", error);
      toast.error("Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    const savedBio = localStorage.getItem(`user_bio_${user.uid}`) || "";
    setFormData({
      displayName: user?.displayName || "",
      photoURL: user?.photoURL || "",
      bio: savedBio,
    });
    setIsEditing(false);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-base-content mb-2">My Profile</h1>
        <p className="text-base-content/70">Manage your account information and settings</p>
      </div>

      {/* Profile Card */}
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          {/* Profile Picture Section */}
          <div className="flex flex-col items-center mb-8">
            <div className="relative">
              <div className="avatar">
                <div className="w-32 h-32 rounded-full ring ring-secondary ring-offset-base-100 ring-offset-2">
                  <img
                    src={
                      isEditing && formData.photoURL
                        ? formData.photoURL
                        : user?.photoURL || "https://via.placeholder.com/150"
                    }
                    alt="Profile"
                    className="object-cover"
                    onError={(e) => {
                      e.target.src = "https://via.placeholder.com/150";
                    }}
                  />
                </div>
              </div>
              {isEditing && (
                <div className="absolute bottom-0 right-0 bg-secondary text-white p-2 rounded-full">
                  <Camera className="w-5 h-5" />
                </div>
              )}
            </div>
          </div>

          {/* Profile Information Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Display Name */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold flex items-center gap-2">
                  <User className="w-4 h-4 text-secondary" />
                  Display Name
                </span>
              </label>
              <input
                type="text"
                name="displayName"
                value={formData.displayName}
                onChange={handleInputChange}
                disabled={!isEditing}
                className={`input input-bordered w-full ${
                  !isEditing ? "input-disabled" : ""
                }`}
                placeholder="Enter your name"
              />
            </div>

            {/* Email (Read-only) */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold flex items-center gap-2">
                  <Mail className="w-4 h-4 text-secondary" />
                  Email Address
                </span>
              </label>
              <input
                type="email"
                value={user?.email || ""}
                disabled
                className="input input-bordered input-disabled w-full"
              />
              <label className="label">
                <span className="label-text-alt text-base-content/60">
                  Email cannot be changed
                </span>
              </label>
            </div>

            {/* Photo URL */}
            {isEditing && (
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold flex items-center gap-2">
                    <Camera className="w-4 h-4 text-secondary" />
                    Photo URL
                  </span>
                </label>
                <input
                  type="url"
                  name="photoURL"
                  value={formData.photoURL}
                  onChange={handleInputChange}
                  className="input input-bordered w-full"
                  placeholder="Enter image URL"
                />
                <label className="label">
                  <span className="label-text-alt text-base-content/60">
                    Provide a direct link to your profile photo
                  </span>
                </label>
              </div>
            )}

            {/* Bio Section */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold flex items-center gap-2">
                  <FileText className="w-4 h-4 text-secondary" />
                  About Me
                </span>
              </label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleInputChange}
                disabled={!isEditing}
                className={`textarea textarea-bordered w-full h-32 ${
                  !isEditing ? "textarea-disabled" : ""
                }`}
                placeholder="Tell others about yourself, your lifestyle, preferences, hobbies, etc."
              />
              <label className="label">
                <span className="label-text-alt text-base-content/60">
                  {formData.bio.length}/500 characters
                </span>
              </label>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 justify-end mt-8">
              {!isEditing ? (
                <button
                  type="button"
                  onClick={() => setIsEditing(true)}
                  className="btn btn-secondary"
                >
                  <Edit2 className="w-4 h-4 mr-2" />
                  Edit Profile
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="btn btn-outline"
                    disabled={loading}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn btn-secondary"
                    disabled={loading}
                  >
                    {loading ? (
                      <span className="loading loading-spinner loading-sm"></span>
                    ) : (
                      <>
                        <Save className="w-4 h-4 mr-2" />
                        Save Changes
                      </>
                    )}
                  </button>
                </>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* Account Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <div className="card bg-base-100 shadow-md">
          <div className="card-body text-center">
            <h3 className="text-2xl font-bold text-secondary">0</h3>
            <p className="text-sm text-base-content/70">Active Listings</p>
          </div>
        </div>
        <div className="card bg-base-100 shadow-md">
          <div className="card-body text-center">
            <h3 className="text-2xl font-bold text-secondary">0</h3>
            <p className="text-sm text-base-content/70">Saved Favorites</p>
          </div>
        </div>
        <div className="card bg-base-100 shadow-md">
          <div className="card-body text-center">
            <h3 className="text-2xl font-bold text-secondary">0</h3>
            <p className="text-sm text-base-content/70">Messages</p>
          </div>
        </div>
      </div>

      {/* Account Information */}
      <div className="card bg-base-100 shadow-xl mt-6">
        <div className="card-body">
          <h2 className="card-title text-xl mb-4">Account Information</h2>
          <div className="space-y-3">
            <div className="flex justify-between py-2 border-b border-base-300">
              <span className="text-base-content/70">Account Created</span>
              <span className="font-medium">
                {user?.metadata?.creationTime
                  ? new Date(user.metadata.creationTime).toLocaleDateString()
                  : "N/A"}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-base-300">
              <span className="text-base-content/70">Last Sign In</span>
              <span className="font-medium">
                {user?.metadata?.lastSignInTime
                  ? new Date(user.metadata.lastSignInTime).toLocaleDateString()
                  : "N/A"}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-base-300">
              <span className="text-base-content/70">Email Verified</span>
              <span className={`badge ${user?.emailVerified ? "badge-success" : "badge-warning"}`}>
                {user?.emailVerified ? "Verified" : "Not Verified"}
              </span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-base-content/70">User ID</span>
              <span className="font-mono text-xs text-base-content/60">
                {user?.uid?.substring(0, 20)}...
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
