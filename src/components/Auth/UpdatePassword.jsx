
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  FaArrowLeft,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaCheckCircle,
  FaExclamationCircle,
} from "react-icons/fa";

const ChangePassword = () => {
  const { user, changePassword } = useAuth();
  const navigate = useNavigate();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!currentPassword || !newPassword || !confirmPassword) {
      setError("Please complete all password fields.");
      return;
    }

    if (newPassword.length < 8) {
      setError("New password must contain at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("New passwords do not match.");
      return;
    }

    if (currentPassword === newPassword) {
      setError("New password must be different from current password.");
      return;
    }

    try {
      setLoading(true);

      await changePassword(currentPassword, newPassword);

      setMessage("Your password has been updated successfully!");

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

      setTimeout(() => {
        navigate("/profile");
      }, 1800);
    } catch (err) {
      setError(err.message || "Failed to update password.");
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg text-center max-w-md w-full">
          <FaLock className="text-4xl text-orange-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold dark:text-white">
            Login Required
          </h2>
          <p className="text-gray-500 mt-2 mb-6">
            Please login before changing your password.
          </p>
          <Link
            to="/login"
            className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold"
          >
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  const PasswordInput = ({
    label,
    value,
    onChange,
    visible,
    toggleVisible,
    placeholder,
  }) => (
    <div>
      <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-200">
        {label}
      </label>

      <div className="relative">
        <input
          type={visible ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-xl px-4 py-3 pr-12 outline-none focus:ring-2 focus:ring-orange-500"
        />

        <button
          type="button"
          onClick={toggleVisible}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-orange-500"
          aria-label={visible ? "Hide password" : "Show password"}
        >
          {visible ? <FaEyeSlash /> : <FaEye />}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4">
      <div className="max-w-xl mx-auto">

        <Link
          to="/profile"
          className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-orange-500 mb-8"
        >
          <FaArrowLeft />
          Back to Profile
        </Link>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">

          <div className="bg-orange-500 p-8 text-white">
            <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center mb-4">
              <FaLock className="text-2xl" />
            </div>

            <h1 className="text-2xl font-bold">
              Change Password
            </h1>

            <p className="text-orange-100 mt-2">
              Create a new password to keep your account secure.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-6">

            {error && (
              <div className="flex items-start gap-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-300 p-4 rounded-xl">
                <FaExclamationCircle className="mt-1 shrink-0" />
                <p className="text-sm">{error}</p>
              </div>
            )}

            {message && (
              <div className="flex items-start gap-3 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-300 p-4 rounded-xl">
                <FaCheckCircle className="mt-1 shrink-0" />
                <p className="text-sm">{message}</p>
              </div>
            )}

            <PasswordInput
              label="Current Password"
              value={currentPassword}
              onChange={setCurrentPassword}
              visible={showCurrent}
              toggleVisible={() => setShowCurrent(!showCurrent)}
              placeholder="Enter current password"
            />

            <PasswordInput
              label="New Password"
              value={newPassword}
              onChange={setNewPassword}
              visible={showNew}
              toggleVisible={() => setShowNew(!showNew)}
              placeholder="Enter new password"
            />

            <p className="text-xs text-gray-500 dark:text-gray-400 -mt-4">
              Password must contain at least 8 characters.
            </p>

            <PasswordInput
              label="Confirm New Password"
              value={confirmPassword}
              onChange={setConfirmPassword}
              visible={showConfirm}
              toggleVisible={() => setShowConfirm(!showConfirm)}
              placeholder="Confirm new password"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition duration-200"
            >
              {loading ? "Updating Password..." : "Update Password"}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
};

export default ChangePassword;
