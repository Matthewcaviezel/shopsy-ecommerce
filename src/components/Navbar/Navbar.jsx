import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaBars,
  FaTimes,
  FaSearch,
  FaShoppingCart,
  FaHeart,
  FaBoxOpen,
  FaBell,
  FaSun,
  FaMoon,
  FaUser,
  FaTrash,
  FaCheck,
  FaHome,
} from "react-icons/fa";

const Navbar = ({
  searchQuery = "",
  setSearchQuery = () => {},
  onSelectProduct,
  cartCount = 0,
  wishlistCount = 0,
  onCartClick = () => {},
  onWishlistClick = () => {},
  onHomeClick = () => {},
  onMyOrdersClick = () => {},
  notifications = [],
  unreadCount = 0,
  onMarkAsRead = () => {},
  onMarkAllAsRead = () => {},
  onDeleteNotification = () => {},
  onClearNotifications = () => {},
  onNotificationClick = () => {},
}) => {
  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window === "undefined") return false;

    return (
      localStorage.getItem("shopsy-theme") === "dark" ||
      document.documentElement.classList.contains("dark")
    );
  });

  // Sinkronisasi Dark Mode dengan seluruh website
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("shopsy-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("shopsy-theme", "light");
    }
  }, [darkMode]);

  const handleSearch = (event) => {
    event.preventDefault();

    // Kembali ke halaman toko agar hasil filter produk terlihat
    onHomeClick();
    setMobileMenuOpen(false);
  };

  const handleHome = () => {
    onHomeClick();
    setMobileMenuOpen(false);
  };

  const handleMyOrders = () => {
    onMyOrdersClick();
    setMobileMenuOpen(false);
    setNotificationOpen(false);
  };

  const handleWishlist = () => {
    onWishlistClick();
    setMobileMenuOpen(false);
  };

  const handleCart = () => {
    onCartClick();
    setMobileMenuOpen(false);
  };

  const handleProfile = () => {
    navigate("/profile");
    setMobileMenuOpen(false);
  };

  const handleNotification = (notification) => {
    if (!notification.read) {
      onMarkAsRead(notification.id);
    }

    onNotificationClick(notification);
    setNotificationOpen(false);
    setMobileMenuOpen(false);
  };

  const formatNotificationDate = (date) => {
    if (!date) return "";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "";

    return parsedDate.toLocaleString("id-ID", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <nav className="sticky top-0 z-[100] w-full border-b border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-[76px] items-center justify-between gap-4">

          {/* LOGO */}
          <button
            type="button"
            onClick={handleHome}
            className="shrink-0 text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white"
          >
            SHOP<span className="text-orange-500">SY.</span>
          </button>

          {/* DESKTOP MENU */}
          <div className="hidden items-center gap-6 lg:flex">
            <button
              type="button"
              onClick={handleHome}
              className="flex items-center gap-2 text-sm font-medium text-gray-700 transition hover:text-orange-500 dark:text-gray-200"
            >
              <FaHome />
              Home
            </button>

            <button
              type="button"
              onClick={handleMyOrders}
              className="flex items-center gap-2 text-sm font-semibold text-gray-700 transition hover:text-orange-500 dark:text-gray-200"
            >
              <FaBoxOpen />
              My Orders
            </button>

            <button
              type="button"
              onClick={handleWishlist}
              className="flex items-center gap-2 text-sm font-medium text-gray-700 transition hover:text-orange-500 dark:text-gray-200"
            >
              <FaHeart />
              Wishlist
              {wishlistCount > 0 && (
                <span className="rounded-full bg-orange-500 px-2 py-0.5 text-xs text-white">
                  {wishlistCount}
                </span>
              )}
            </button>
          </div>

          {/* SEARCH */}
          <form
            onSubmit={handleSearch}
            className="hidden max-w-sm flex-1 md:flex"
          >
            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(event) =>
                  setSearchQuery(event.target.value)
                }
                placeholder="Search products..."
                className="w-full rounded-full border border-gray-200 bg-gray-100 py-2.5 pl-4 pr-11 text-sm text-gray-900 outline-none transition focus:border-orange-500 focus:bg-white dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:focus:bg-gray-800"
              />

              <button
                type="submit"
                aria-label="Search products"
                className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-gray-500 transition hover:bg-orange-500 hover:text-white"
              >
                <FaSearch />
              </button>
            </div>
          </form>

          {/* RIGHT ACTIONS */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">

            {/* CART */}
            <button
              type="button"
              onClick={handleCart}
              aria-label="Shopping cart"
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-gray-700 transition hover:bg-orange-50 hover:text-orange-500 dark:text-gray-200 dark:hover:bg-gray-800"
            >
              <FaShoppingCart className="text-lg" />

              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1 text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>

            {/* NOTIFICATIONS */}
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setNotificationOpen((prev) => !prev)
                }
                aria-label="Notifications"
                className="relative flex h-10 w-10 items-center justify-center rounded-full text-gray-700 transition hover:bg-orange-50 hover:text-orange-500 dark:text-gray-200 dark:hover:bg-gray-800"
              >
                <FaBell className="text-lg" />

                {unreadCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notificationOpen && (
                <>
                  <button
                    type="button"
                    aria-label="Close notifications"
                    onClick={() => setNotificationOpen(false)}
                    className="fixed inset-0 z-[101] cursor-default"
                  />

                  <div className="absolute right-0 top-12 z-[102] w-[min(350px,calc(100vw-32px))] overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl dark:border-gray-700 dark:bg-gray-800">
                    <div className="flex items-center justify-between border-b border-gray-100 p-4 dark:border-gray-700">
                      <div>
                        <h3 className="font-bold text-gray-900 dark:text-white">
                          Notifications
                        </h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {unreadCount} unread notifications
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={onMarkAllAsRead}
                        className="text-xs font-semibold text-orange-500 hover:text-orange-600"
                      >
                        Mark all read
                      </button>
                    </div>

                    <div className="max-h-80 overflow-y-auto">
                      {notifications.length > 0 ? (
                        notifications.map((notification) => (
                          <div
                            key={notification.id}
                            className={`flex gap-3 border-b border-gray-100 p-3 last:border-0 dark:border-gray-700 ${
                              !notification.read
                                ? "bg-orange-50/70 dark:bg-orange-900/10"
                                : ""
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() =>
                                handleNotification(notification)
                              }
                              className="min-w-0 flex-1 text-left"
                            >
                              <p className="text-sm font-semibold text-gray-900 dark:text-white">
                                {notification.title || "Notification"}
                              </p>

                              <p className="mt-1 text-xs text-gray-600 dark:text-gray-300">
                                {notification.message || ""}
                              </p>

                              <p className="mt-1 text-[11px] text-gray-400">
                                {formatNotificationDate(
                                  notification.date
                                )}
                              </p>
                            </button>

                            <button
                              type="button"
                              aria-label="Delete notification"
                              onClick={() =>
                                onDeleteNotification(notification.id)
                              }
                              className="h-8 w-8 shrink-0 rounded-full text-gray-400 hover:bg-red-50 hover:text-red-500 dark:hover:bg-gray-700"
                            >
                              <FaTrash className="mx-auto text-xs" />
                            </button>
                          </div>
                        ))
                      ) : (
                        <div className="px-4 py-10 text-center">
                          <FaBell className="mx-auto mb-3 text-2xl text-gray-300" />
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            No notifications yet
                          </p>
                        </div>
                      )}
                    </div>

                    {notifications.length > 0 && (
                      <div className="border-t border-gray-100 p-3 dark:border-gray-700">
                        <button
                          type="button"
                          onClick={onClearNotifications}
                          className="w-full text-center text-xs font-semibold text-red-500 hover:text-red-600"
                        >
                          Clear all notifications
                        </button>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* DARK MODE */}
            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label="Toggle dark mode"
              className="flex h-10 w-10 items-center justify-center rounded-full text-gray-700 transition hover:bg-orange-50 hover:text-orange-500 dark:text-gray-200 dark:hover:bg-gray-800"
            >
              {darkMode ? (
                <FaSun className="text-lg" />
              ) : (
                <FaMoon className="text-lg" />
              )}
            </button>

            {/* PROFILE */}
            <button
              type="button"
              onClick={handleProfile}
              aria-label="My profile"
              className="hidden h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-700 transition hover:bg-orange-100 hover:text-orange-500 dark:bg-gray-800 dark:text-gray-200 sm:flex"
            >
              <FaUser />
            </button>

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              onClick={() =>
                setMobileMenuOpen((prev) => !prev)
              }
              aria-label="Toggle menu"
              className="flex h-10 w-10 items-center justify-center rounded-full text-gray-700 hover:bg-gray-100 dark:text-white dark:hover:bg-gray-800 lg:hidden"
            >
              {mobileMenuOpen ? (
                <FaTimes className="text-xl" />
              ) : (
                <FaBars className="text-xl" />
              )}
            </button>
          </div>
        </div>

        {/* MOBILE SEARCH */}
        <form
          onSubmit={handleSearch}
          className="pb-3 md:hidden"
        >
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(event) =>
                setSearchQuery(event.target.value)
              }
              placeholder="Search products..."
              className="w-full rounded-full border border-gray-200 bg-gray-100 py-2.5 pl-4 pr-11 text-sm text-gray-900 outline-none focus:border-orange-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
            />

            <button
              type="submit"
              aria-label="Search products"
              className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-gray-500 hover:bg-orange-500 hover:text-white"
            >
              <FaSearch />
            </button>
          </div>
        </form>

        {/* MOBILE MENU */}
        {mobileMenuOpen && (
          <div className="border-t border-gray-200 py-3 dark:border-gray-700 lg:hidden">
            <div className="flex flex-col gap-1">
              <button
                type="button"
                onClick={handleHome}
                className="flex items-center gap-3 rounded-lg px-4 py-3 text-left text-sm font-medium text-gray-700 hover:bg-orange-50 hover:text-orange-500 dark:text-gray-200 dark:hover:bg-gray-800"
              >
                <FaHome />
                Home
              </button>

              <button
                type="button"
                onClick={handleMyOrders}
                className="flex items-center gap-3 rounded-lg px-4 py-3 text-left text-sm font-semibold text-gray-700 hover:bg-orange-50 hover:text-orange-500 dark:text-gray-200 dark:hover:bg-gray-800"
              >
                <FaBoxOpen />
                My Orders
              </button>

              <button
                type="button"
                onClick={handleWishlist}
                className="flex items-center gap-3 rounded-lg px-4 py-3 text-left text-sm font-medium text-gray-700 hover:bg-orange-50 hover:text-orange-500 dark:text-gray-200 dark:hover:bg-gray-800"
              >
                <FaHeart />
                Wishlist ({wishlistCount})
              </button>

              <button
                type="button"
                onClick={handleCart}
                className="flex items-center gap-3 rounded-lg px-4 py-3 text-left text-sm font-medium text-gray-700 hover:bg-orange-50 hover:text-orange-500 dark:text-gray-200 dark:hover:bg-gray-800"
              >
                <FaShoppingCart />
                Shopping Cart ({cartCount})
              </button>

              <button
                type="button"
                onClick={handleProfile}
                className="flex items-center gap-3 rounded-lg px-4 py-3 text-left text-sm font-medium text-gray-700 hover:bg-orange-50 hover:text-orange-500 dark:text-gray-200 dark:hover:bg-gray-800"
              >
                <FaUser />
                My Profile
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;