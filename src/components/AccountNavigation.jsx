
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";

import { useAuth } from "../context/AuthContext";

const AccountNavigation = () => {
  const { user, signOut, loading } = useAuth();
  const navigate = useNavigate();

  if (loading) return null;

  const handleLogout = () => {
    signOut();
    navigate("/", { replace: true });
  };

  return (
    <div className="flex items-center justify-end gap-3 border-b border-gray-100 bg-white px-5 py-3 dark:border-gray-700 dark:bg-gray-900">
      {user ? (
        <>
          <Link
            to="/profile"
            className="flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-orange-500 dark:text-white"
          >
            <FaUserCircle className="text-xl" />
            <span>{user.name}</span>
          </Link>

          <button
            onClick={handleLogout}
            className="rounded-full bg-red-500 px-4 py-2 text-sm font-semibold text-white hover:bg-red-600"
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <Link
            to="/login"
            className="rounded-full border border-orange-500 px-4 py-2 text-sm font-semibold text-orange-500 hover:bg-orange-50 dark:hover:bg-gray-800"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-600"
          >
            Register
          </Link>
        </>
      )}
    </div>
  );
};

export default AccountNavigation;
