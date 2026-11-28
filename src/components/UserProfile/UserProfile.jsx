
import React, { useEffect, useState } from "react";
import {
  FaUserCircle,
  FaEnvelope,
  FaPhone,
  FaLock,
  FaSignOutAlt,
  FaArrowLeft,
} from "react-icons/fa";

const UserProfile = ({
  user,
  onUpdateProfile,
  onChangePassword,
  onLogout,
  onBack,
}) => {
  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setName(user?.name || "");
    setPhone(user?.phone || "");
  }, [user]);

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!name.trim()) {
      setError("Name cannot be empty.");
      return;
    }

    const result = onUpdateProfile({
      name: name.trim(),
      phone: phone.trim(),
    });

    if (result.success) {
      setMessage("Profile updated successfully!");
    } else {
      setError(result.message);
    }
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!currentPassword || !newPassword || !confirmPassword) {
      setError("Please complete all password fields.");
      return;
    }

    if (newPassword.length < 6) {
      setError("New password must contain at least 6 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("New passwords do not match.");
      return;
    }

    const result = onChangePassword(currentPassword, newPassword);

    if (result.success) {
      setMessage("Password changed successfully!");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="min-h-[75vh] bg-gray-50 px-4 py-10 dark:bg-gray-900">
      <div className="mx-auto max-w-3xl">
        <button
          onClick={onBack}
          className="mb-6 flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-orange-500"
        >
          <FaArrowLeft /> Back to Shop
        </button>

        <div className="mb-6 rounded-2xl bg-white p-6 shadow-md dark:bg-gray-800">
          <div className="flex flex-col items-center gap-3 sm:flex-row">
            <FaUserCircle className="text-6xl text-orange-500" />

            <div className="text-center sm:text-left">
              <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
                My Profile
              </h1>
              <p className="text-gray-500 dark:text-gray-300">
                Welcome, {user?.name}
              </p>
            </div>
          </div>
        </div>

        {(message || error) && (
          <div
            className={`mb-5 rounded-lg p-3 text-sm ${
              error
                ? "bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-300"
                : "bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-300"
            }`}
          >
            {error || message}
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          {/* EDIT PROFILE */}
          <form
            onSubmit={handleProfileSubmit}
            className="rounded-2xl bg-white p-6 shadow-md dark:bg-gray-800"
          >
            <h2 className="mb-5 text-xl font-bold dark:text-white">
              Personal Information
            </h2>

            <label className="mb-2 block text-sm font-medium dark:text-white">
              Full Name
            </label>
            <div className="mb-4 flex items-center rounded-lg border border-gray-300 px-3 dark:border-gray-600">
              <FaUserCircle className="text-gray-400" />
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-transparent px-3 py-3 outline-none dark:text-white"
              />
            </div>

            <label className="mb-2 block text-sm font-medium dark:text-white">
              Email Address
            </label>
            <div className="mb-4 flex items-center rounded-lg border border-gray-300 px-3 opacity-70 dark:border-gray-600">
              <FaEnvelope className="text-gray-400" />
              <input
                value={user?.email || ""}
                readOnly
                className="w-full bg-transparent px-3 py-3 outline-none dark:text-white"
              />
            </div>

            <label className="mb-2 block text-sm font-medium dark:text-white">
              Phone Number
            </label>
            <div className="mb-5 flex items-center rounded-lg border border-gray-300 px-3 dark:border-gray-600">
              <FaPhone className="text-gray-400" />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Your phone number"
                className="w-full bg-transparent px-3 py-3 outline-none dark:text-white"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-orange-500 py-3 font-semibold text-white hover:bg-orange-600"
            >
              Save Changes
            </button>
          </form>

          {/* CHANGE PASSWORD */}
          <form
            onSubmit={handlePasswordSubmit}
            className="rounded-2xl bg-white p-6 shadow-md dark:bg-gray-800"
          >
            <h2 className="mb-5 text-xl font-bold dark:text-white">
              Change Password
            </h2>

            <label className="mb-2 block text-sm font-medium dark:text-white">
              Current Password
            </label>
            <div className="mb-4 flex items-center rounded-lg border border-gray-300 px-3 dark:border-gray-600">
              <FaLock className="text-gray-400" />
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full bg-transparent px-3 py-3 outline-none dark:text-white"
                autoComplete="current-password"
              />
            </div>

            <label className="mb-2 block text-sm font-medium dark:text-white">
              New Password
            </label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="mb-4 w-full rounded-lg border border-gray-300 bg-transparent px-3 py-3 outline-none dark:border-gray-600 dark:text-white"
              autoComplete="new-password"
            />

            <label className="mb-2 block text-sm font-medium dark:text-white">
              Confirm New Password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="mb-5 w-full rounded-lg border border-gray-300 bg-transparent px-3 py-3 outline-none dark:border-gray-600 dark:text-white"
              autoComplete="new-password"
            />

            <button
              type="submit"
              className="w-full rounded-full bg-blue-900 py-3 font-semibold text-white hover:bg-blue-800"
            >
              Update Password
            </button>
          </form>
        </div>

        <button
          onClick={onLogout}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-full border border-red-300 py-3 font-semibold text-red-500 transition hover:bg-red-50 dark:hover:bg-red-900/20"
        >
          <FaSignOutAlt /> Logout
        </button>
      </div>
    </div>
  );
};

export default UserProfile;
