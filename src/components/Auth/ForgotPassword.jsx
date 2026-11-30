
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock } from "react-icons/fa";

import { useAuth } from "../../context/AuthContext";

const ForgotPassword = () => {
  const { resetPassword } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Password tidak sama.");
      return;
    }

    setLoading(true);

    try {
      await resetPassword(email, password);
      setSuccess(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[75vh] bg-gray-50 px-4 py-12 dark:bg-gray-900">
      <div className="mx-auto max-w-md rounded-2xl bg-white p-8 shadow-lg dark:bg-gray-800">
        <Link
          to="/login"
          className="mb-6 inline-block text-sm text-gray-500 hover:text-orange-500"
        >
          ← Back to Login
        </Link>

        {success ? (
          <div className="text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl text-green-600">
              ✓
            </div>

            <h1 className="text-2xl font-bold dark:text-white">
              Password Updated!
            </h1>

            <p className="mt-3 text-gray-500 dark:text-gray-300">
              Password demo berhasil diperbarui.
            </p>

            <button
              onClick={() => navigate("/login")}
              className="mt-6 w-full rounded-full bg-orange-500 py-3 font-semibold text-white hover:bg-orange-600"
            >
              Go to Login
            </button>
          </div>
        ) : (
          <>
            <h1 className="text-2xl font-bold dark:text-white">
              Forgot Password?
            </h1>

            <p className="mb-6 mt-2 text-sm text-gray-500 dark:text-gray-300">
              Masukkan email akun dan buat password baru untuk demo ini.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium dark:text-white">
                  Email Address
                </label>
                <div className="flex items-center rounded-lg border border-gray-300 px-4 dark:border-gray-600">
                  <FaEnvelope className="text-gray-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full bg-transparent px-3 py-3 outline-none dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium dark:text-white">
                  New Password
                </label>
                <div className="flex items-center rounded-lg border border-gray-300 px-4 dark:border-gray-600">
                  <FaLock className="text-gray-400" />
                  <input
                    type="password"
                    required
                    minLength={8}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 8 characters"
                    className="w-full bg-transparent px-3 py-3 outline-none dark:text-white"
                  />
                </div>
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
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                  className="w-full rounded-lg border border-gray-300 bg-transparent px-4 py-3 outline-none dark:border-gray-600 dark:text-white"
                />
              </div>

              {error && (
                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-900/30 dark:text-red-300">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-full bg-orange-500 py-3 font-semibold text-white hover:bg-orange-600 disabled:opacity-60"
              >
                {loading ? "Updating..." : "Reset Password"}
              </button>
            </form>

            <p className="mt-4 text-xs text-gray-500">
              Demo frontend-only: reset ini tidak memverifikasi kepemilikan email.
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
