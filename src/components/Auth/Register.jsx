
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaPhone,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

import { useAuth } from "../../context/AuthContext";

const Register = () => {
  const { signUp, verifyEmail } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [registered, setRegistered] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Password dan konfirmasi password tidak sama.");
      return;
    }

    setLoading(true);

    try {
      await signUp({
        name,
        email,
        phone,
        password,
      });

      setRegistered(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = () => {
    verifyEmail(email.trim().toLowerCase());
    navigate("/login", {
      state: { message: "Akun berhasil diverifikasi. Silakan login." },
    });
  };

  if (registered) {
    return (
      <div className="flex min-h-[75vh] items-center justify-center bg-gray-50 px-4 py-12 dark:bg-gray-900">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-lg dark:bg-gray-800">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl text-green-600">
            ✓
          </div>

          <h1 className="text-2xl font-bold dark:text-white">
            Registration Successful!
          </h1>

          <p className="mt-3 text-gray-500 dark:text-gray-300">
            Akun demo berhasil dibuat untuk:
          </p>

          <p className="mt-2 break-all font-semibold text-orange-500">
            {email}
          </p>

          <div className="mt-6 rounded-lg bg-orange-50 p-4 text-left text-sm text-orange-800 dark:bg-orange-900/20 dark:text-orange-200">
            <strong>Simulasi Email Verification</strong>
            <p className="mt-2">
              Pada versi frontend-only, tidak ada email yang dikirim.
              Klik tombol berikut untuk menyimulasikan verifikasi.
            </p>
          </div>

          <button
            onClick={handleVerify}
            className="mt-6 w-full rounded-full bg-orange-500 py-3 font-semibold text-white hover:bg-orange-600"
          >
            Verify My Account
          </button>

          <button
            onClick={() => navigate("/login")}
            className="mt-3 text-sm text-gray-500 hover:text-orange-500"
          >
            Back to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[75vh] bg-gray-50 px-4 py-12 dark:bg-gray-900">
      <div className="mx-auto max-w-md rounded-2xl bg-white p-8 shadow-lg dark:bg-gray-800">
        <Link
          to="/"
          className="mb-6 inline-block text-sm text-gray-500 hover:text-orange-500"
        >
          ← Back to Shop
        </Link>

        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
            Create Account
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-300">
            Join Shopsy and start shopping!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium dark:text-white">
              Full Name
            </label>
            <div className="flex items-center rounded-lg border border-gray-300 px-4 dark:border-gray-600">
              <FaUser className="text-gray-400" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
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

          <div>
            <label className="mb-2 block text-sm font-medium dark:text-white">
              Password
            </label>
            <div className="flex items-center rounded-lg border border-gray-300 px-4 dark:border-gray-600">
              <FaLock className="text-gray-400" />
              <input
                type={showPassword ? "text" : "password"}
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 8 characters"
                className="w-full bg-transparent px-3 py-3 outline-none dark:text-white"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="text-gray-400"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium dark:text-white">
              Confirm Password
            </label>
            <input
              type="password"
              required
              minLength={8}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm your password"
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
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600 dark:text-gray-300">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-orange-500 hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
