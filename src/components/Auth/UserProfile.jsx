
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaLock,
  FaSave,
  FaSignOutAlt,
  FaShieldAlt,
} from "react-icons/fa";

import { useAuth } from "../../context/AuthContext";

const UserProfile = () => {
  const {
    user,
    updateProfile,
    changePassword,
    signOut,
  } = useAuth();

  const navigate = useNavigate();

  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleProfileSave = (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      updateProfile({ name, phone });
      setMessage("Profile updated successfully!");
    } catch (err) {
      setError(err.message);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (newPassword !== confirmPassword) {
      setError("New password does not match.");
      return;
    }

    setLoading(true);

    try {
      await changePassword(currentPassword, newPassword);

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

      setMessage("Password changed successfully!");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    signOut();
    navigate("/", { replace: true });
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10 dark:bg-gray-900">
      <div className="mx-auto max-w-4xl">
        <Link
          to="/"
          className="mb-6 inline-block text-sm text-gray-500 hover:text-orange-500"
        >
          ← Back to Shop
        </Link>

        <div className="overflow-hidden rounded-2xl bg-white shadow-lg dark:bg-gray-800">

          {/* PROFILE HEADER */}
          <div className="bg-gradient-to-r from-orange-400 to-orange-600 p-8 text-white">
            <div className="flex flex-wrap items-center gap-5">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-4xl text-orange-500">
                <FaUser />
              </div>

              <div>
                <h1 className="text-2xl font-bold">
                  {user?.name}
                </h1>

                <p className="text-sm text-orange-50">
                  {user?.email}
                </p>

                <div className="mt-2 flex items-center gap-2 text-xs">
                  <FaShieldAlt />
                  {user?.emailVerified
                    ? "Verified Account"
                    : "Unverified Account"}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8 p-6 sm:p-8">

            {(message || error) && (
              <p
                className={`rounded-lg p-3 text-sm ${
                  error
                    ? "bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-300"
                    : "bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-300"
                }`}
              >
                {error || message}
              </p>
            )}

            {/* PERSONAL INFORMATION */}
            <section>
              <h2 className="mb-5 text-xl font-bold dark:text-white">
                Personal Information
              </h2>

              <form onSubmit={handleProfileSave} className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-medium dark:text-white">
                    Full Name
                  </label>

                  <div className="flex items-center rounded-lg border border-gray-300 px-4 dark:border-gray-600">
                    <FaUser className="text-gray-400" />

                    <input
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-transparent px-3 py-3 outline-none dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium dark:text-white">
                    Email Address
                  </label>

                  <div className="flex items-center rounded-lg border border-gray-300 px-4 dark:border-gray-600">
                    <FaEnvelope className="text-gray-400" />

                    <input
                      value={user?.email || ""}
                      disabled
                      className="w-full bg-transparent px-3 py-3 text-gray-500 outline-none dark:text-gray-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium dark:text-white">
                    Phone Number
                  </label>

                  <div className="flex items-center rounded-lg border border-gray-300 px-4 dark:border-gray-600">
                    <FaPhone className="text-gray-400" />

                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="08xxxxxxxxxx"
                      className="w-full bg-transparent px-3 py-3 outline-none dark:text-white"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 font-semibold text-white hover:bg-orange-600"
                >
                  <FaSave />
                  Save Profile
                </button>
              </form>
            </section>

            <hr className="dark:border-gray-700" />

            {/* CHANGE PASSWORD */}
            <section>
              <h2 className="mb-4 text-xl font-bold dark:text-white">
                Change Password
              </h2>

              <form
                onSubmit={handlePasswordChange}
                className="space-y-4"
              >
                <div>
                  <label className="mb-2 block text-sm font-medium dark:text-white">
                    Current Password
                  </label>

                  <input
                    type="password"
                    required
                    value={currentPassword}
                    onChange={(e) =>
                      setCurrentPassword(e.target.value)
                    }
                    placeholder="Current password"
                    className="w-full rounded-lg border border-gray-300 bg-transparent px-4 py-3 outline-none dark:border-gray-600 dark:text-white"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium dark:text-white">
                    New Password
                  </label>

                  <input
                    type="password"
                    required
                    minLength={8}
                    value={newPassword}
                    onChange={(e) =>
                      setNewPassword(e.target.value)
                    }
                    placeholder="At least 8 characters"
                    className="w-full rounded-lg border border-gray-300 bg-transparent px-4 py-3 outline-none dark:border-gray-600 dark:text-white"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium dark:text-white">
                    Confirm New Password
                  </label>

                  <input
                    type="password"
                    required
                    minLength={8}
                    value={confirmPassword}
                    onChange={(e) =>
                      setConfirmPassword(e.target.value)
                    }
                    placeholder="Confirm new password"
                    className="w-full rounded-lg border border-gray-300 bg-transparent px-4 py-3 outline-none dark:border-gray-600 dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center gap-2 rounded-full bg-gray-800 px-6 py-3 font-semibold text-white hover:bg-gray-700 disabled:opacity-60 dark:bg-gray-600"
                >
                  <FaLock />
                  {loading ? "Updating..." : "Change Password"}
                </button>
              </form>
            </section>

            <hr className="dark:border-gray-700" />

            {/* ACCOUNT INFORMATION */}
            <section>
              <h2 className="mb-3 text-xl font-bold dark:text-white">
                Account Information
              </h2>

              <p className="text-sm text-gray-500 dark:text-gray-300">
                Member since:{" "}
                {user?.createdAt
                  ? new Date(user.createdAt).toLocaleDateString("id-ID")
                  : "-"}
              </p>
            </section>

            <hr className="dark:border-gray-700" />

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-full bg-red-500 px-8 py-3 font-semibold text-white hover:bg-red-600"
            >
              <FaSignOutAlt />
              Logout
            </button>

          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
