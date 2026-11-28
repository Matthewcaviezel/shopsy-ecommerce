
import React, { useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

const Register = ({
  onRegister,
  onLoginClick,
  onHomeClick,
}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (
      !name.trim() ||
      !email.trim() ||
      !password ||
      !confirmPassword
    ) {
      setError("Please complete all fields.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const result = onRegister({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
    });

    if (!result.success) {
      setError(result.message);
    }
  };

  return (
    <div className="min-h-[75vh] bg-gray-50 px-4 py-12 dark:bg-gray-900">
      <div className="mx-auto max-w-md rounded-2xl bg-white p-8 shadow-lg dark:bg-gray-800">

        <button
          type="button"
          onClick={onHomeClick}
          className="mb-6 text-sm font-medium text-gray-500 hover:text-orange-500"
        >
          ← Back to Shop
        </button>

        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
            Create Account
          </h1>

          <p className="mt-2 text-gray-500 dark:text-gray-300">
            Join Shopsy and start shopping!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* FULL NAME */}
          <div>
            <label className="mb-2 block text-sm font-medium dark:text-white">
              Full Name
            </label>

            <div className="flex items-center rounded-lg border border-gray-300 px-4 dark:border-gray-600">
              <FaUser className="text-gray-400" />

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full bg-transparent px-3 py-3 outline-none dark:text-white"
                autoComplete="name"
              />
            </div>
          </div>

          {/* EMAIL */}
          <div>
            <label className="mb-2 block text-sm font-medium dark:text-white">
              Email Address
            </label>

            <div className="flex items-center rounded-lg border border-gray-300 px-4 dark:border-gray-600">
              <FaEnvelope className="text-gray-400" />

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="w-full bg-transparent px-3 py-3 outline-none dark:text-white"
                autoComplete="email"
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div>
            <label className="mb-2 block text-sm font-medium dark:text-white">
              Password
            </label>

            <div className="flex items-center rounded-lg border border-gray-300 px-4 dark:border-gray-600">
              <FaLock className="text-gray-400" />

              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="w-full bg-transparent px-3 py-3 outline-none dark:text-white"
                autoComplete="new-password"
              />

              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="text-gray-400"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          {/* CONFIRM PASSWORD */}
          <div>
            <label className="mb-2 block text-sm font-medium dark:text-white">
              Confirm Password
            </label>

            <div className="flex items-center rounded-lg border border-gray-300 px-4 dark:border-gray-600">
              <FaLock className="text-gray-400" />

              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
                className="w-full bg-transparent px-3 py-3 outline-none dark:text-white"
                autoComplete="new-password"
              />
            </div>
          </div>

          {/* ERROR MESSAGE */}
          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-900/30 dark:text-red-300">
              {error}
            </p>
          )}

          {/* REGISTER BUTTON */}
          <button
            type="submit"
            className="w-full rounded-full bg-orange-500 py-3 font-semibold text-white transition hover:bg-orange-600"
          >
            Create Account
          </button>

        </form>

        <p className="mt-6 text-center text-sm text-gray-600 dark:text-gray-300">
          Already have an account?{" "}

          <button
            type="button"
            onClick={onLoginClick}
            className="font-semibold text-orange-500 hover:underline"
          >
            Login
          </button>
        </p>

      </div>
    </div>
  );
};

export default Register;
