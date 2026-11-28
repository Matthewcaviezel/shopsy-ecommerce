
import { useEffect, useState } from "react";
import { ProductsData } from "../../data/products";
import Logo from "../../assets/logo.png";

import {
  FaSearch,
  FaShoppingCart,
  FaMoon,
  FaSun,
  FaCaretDown,
  FaHeart,
  FaUserCircle,
  FaSignOutAlt,
  FaChevronDown,
} from "react-icons/fa";

const Menu = [
  { id: 1, name: "Home", link: "/#" },
  { id: 2, name: "Top Rated", link: "/#services" },
  { id: 3, name: "Kids Wear", link: "/#" },
  { id: 4, name: "Mens Wear", link: "/#" },
  { id: 5, name: "Electronics", link: "/#" },
];

const DropdownLinks = [
  { id: 1, name: "Trending Products", link: "/#" },
  { id: 2, name: "Best Selling", link: "/#" },
  { id: 3, name: "Top Rated", link: "/#services" },
];

const Navbar = ({
  searchQuery = "",
  setSearchQuery,
  onSelectProduct,
  cartCount = 0,
  wishlistCount = 0,
  onCartClick,
  onWishlistClick,
  onHomeClick,

  // AUTH PROPS
  currentUser,
  onLoginClick,
  onProfileClick,
  onLogout,
}) => {
  // DARK MODE
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  // ACCOUNT DROPDOWN
  const [accountOpen, setAccountOpen] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  // SEARCH RESULTS
  const searchResults = ProductsData.filter((product) =>
    product.title
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase())
  ).slice(0, 6);

  // FORMAT PRICE
  const formatPrice = (price) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(price);

  // PILIH PRODUK DARI SEARCH
  const handleProductClick = (product) => {
    onSelectProduct?.(product);
    setSearchQuery?.("");
  };

  // BUKA PROFILE
  const handleProfileClick = () => {
    setAccountOpen(false);
    onProfileClick?.();
  };

  // LOGOUT
  const handleLogoutClick = () => {
    setAccountOpen(false);
    onLogout?.();
  };

  return (
    <div className="relative z-40 bg-amber-400 shadow-md transition-colors duration-300 dark:bg-gray-900 dark:text-white">

      {/* UPPER NAVBAR */}
      <div className="bg-amber-400 px-3 py-3 dark:bg-gray-900 sm:px-8 sm:py-2">
        <div className="container mx-auto flex items-center justify-between gap-2 sm:gap-3">

          {/* LOGO */}
          <button
            type="button"
            onClick={onHomeClick}
            className="flex flex-shrink-0 items-center gap-2 text-xl font-bold sm:text-3xl"
          >
            <img
              src={Logo}
              alt="Shopsy Logo"
              className="w-9 sm:w-10"
            />
            <span>Shopsy</span>
          </button>

          {/* SEARCH */}
          <div className="relative hidden sm:block">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery?.(e.target.value)}
              className="
                w-[200px] rounded-full border border-gray-300
                bg-white px-4 py-2 pr-10 text-gray-800
                transition-all duration-300
                focus:w-[280px] focus:border-orange-500 focus:outline-none
                dark:border-gray-600 dark:bg-gray-800 dark:text-white
              "
            />

            <FaSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-300" />

            {searchQuery.trim() !== "" && (
              <div
                className="
                  absolute left-0 top-full z-[9999] mt-2
                  max-h-[350px] w-[300px] overflow-y-auto
                  rounded-lg border border-gray-200
                  bg-white text-gray-800 shadow-xl
                  dark:border-gray-700 dark:bg-gray-800 dark:text-white
                "
              >
                {searchResults.length > 0 ? (
                  searchResults.map((product) => (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => handleProductClick(product)}
                      className="
                        flex w-full items-center gap-3
                        border-b border-gray-100 p-3 text-left
                        transition-colors hover:bg-orange-50
                        dark:border-gray-700 dark:hover:bg-gray-700
                      "
                    >
                      <img
                        src={product.img}
                        alt={product.title}
                        className="h-14 w-14 flex-shrink-0 rounded-md bg-gray-100 object-cover"
                      />

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold">
                          {product.title}
                        </p>

                        <p className="mt-1 text-xs text-gray-500 dark:text-gray-300">
                          {product.category}
                        </p>

                        <p className="mt-1 text-sm font-medium text-orange-500">
                          {formatPrice(product.price)}
                        </p>
                      </div>
                    </button>
                  ))
                ) : (
                  <p className="p-4 text-sm text-gray-500 dark:text-gray-300">
                    No products found.
                  </p>
                )}
              </div>
            )}
          </div>

          {/* NAVBAR ACTIONS */}
          <div className="flex flex-shrink-0 items-center gap-2 sm:gap-3">

            {/* DARK MODE */}
            <button
              onClick={() => setDarkMode((prev) => !prev)}
              className="
                flex h-9 w-9 flex-shrink-0 cursor-pointer
                items-center justify-center rounded-full
                bg-gray-700 transition-all duration-300
                hover:bg-gray-800 dark:bg-gray-600 dark:hover:bg-gray-500
                sm:h-10 sm:w-10
              "
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <FaSun className="text-lg text-yellow-400" />
              ) : (
                <FaMoon className="text-lg text-white" />
              )}
            </button>

            {/* WISHLIST BUTTON */}
            <button
              onClick={onWishlistClick}
              className="
                group relative flex h-9 w-9 flex-shrink-0
                items-center justify-center rounded-full
                bg-white text-red-500 shadow-sm
                transition-all duration-300 hover:bg-red-50
                sm:h-10 sm:w-auto sm:gap-2 sm:px-3
              "
              aria-label="Open Wishlist"
              title="Wishlist"
            >
              <FaHeart className="text-lg transition-transform group-hover:scale-110" />

              <span className="hidden text-sm font-medium sm:inline">
                Wishlist
              </span>

              {wishlistCount > 0 && (
                <span
                  className="
                    absolute -right-2 -top-2 flex h-5 min-w-5
                    items-center justify-center rounded-full
                    bg-red-500 px-1 text-xs font-bold text-white
                    ring-2 ring-amber-400 dark:ring-gray-900
                  "
                >
                  {wishlistCount > 99 ? "99+" : wishlistCount}
                </span>
              )}
            </button>

            {/* CART BUTTON */}
            <button
              onClick={onCartClick}
              className="
                group relative flex flex-shrink-0 items-center gap-2
                rounded-full bg-blue-900 px-3 py-2
                text-white transition-all duration-300 hover:bg-blue-800
              "
              aria-label="Open shopping cart"
            >
              <span
                className="
                  max-w-0 overflow-hidden whitespace-nowrap
                  text-sm font-medium opacity-0
                  transition-all duration-300
                  group-hover:max-w-[60px] group-hover:opacity-100
                  sm:max-w-[60px] sm:opacity-100
                "
              >
                Cart
              </span>

              <FaShoppingCart className="text-lg" />

              {cartCount > 0 && (
                <span
                  className="
                    absolute -right-2 -top-2 flex h-5 min-w-5
                    items-center justify-center rounded-full
                    bg-red-500 px-1 text-xs font-bold text-white
                    ring-2 ring-amber-400 dark:ring-gray-900
                  "
                >
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </button>

            {/* LOGIN / USER ACCOUNT */}
            {!currentUser ? (
              <button
                onClick={onLoginClick}
                className="
                  flex flex-shrink-0 items-center gap-2
                  rounded-full bg-white px-3 py-2
                  text-sm font-semibold text-gray-800
                  shadow-sm transition hover:bg-orange-50
                  sm:px-4
                "
              >
                <FaUserCircle className="text-lg text-orange-500" />
                <span>Login</span>
              </button>
            ) : (
              <div className="relative">
                <button
                  onClick={() => setAccountOpen((prev) => !prev)}
                  className="
                    flex max-w-[145px] items-center gap-2
                    rounded-full bg-white px-3 py-2
                    text-sm font-semibold text-gray-800
                    shadow-sm transition hover:bg-orange-50
                    sm:max-w-[190px] sm:px-4
                  "
                >
                  <FaUserCircle className="flex-shrink-0 text-lg text-orange-500" />

                  <span className="truncate">
                    {currentUser.name?.split(" ")[0] || "Account"}
                  </span>

                  <FaChevronDown
                    className={`flex-shrink-0 text-xs transition-transform ${
                      accountOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {accountOpen && (
                  <div
                    className="
                      absolute right-0 top-full z-[9999] mt-2
                      w-52 overflow-hidden rounded-xl
                      border border-gray-200 bg-white
                      text-gray-800 shadow-xl
                      dark:border-gray-700 dark:bg-gray-800 dark:text-white
                    "
                  >
                    <div className="border-b border-gray-100 px-4 py-3 dark:border-gray-700">
                      <p className="truncate text-sm font-semibold">
                        {currentUser.name}
                      </p>
                      <p className="truncate text-xs text-gray-500 dark:text-gray-400">
                        {currentUser.email}
                      </p>
                    </div>

                    <button
                      onClick={handleProfileClick}
                      className="
                        flex w-full items-center gap-3 px-4 py-3
                        text-left text-sm transition
                        hover:bg-orange-50 hover:text-orange-500
                        dark:hover:bg-gray-700
                      "
                    >
                      <FaUserCircle />
                      My Profile
                    </button>

                    <button
                      onClick={handleLogoutClick}
                      className="
                        flex w-full items-center gap-3 px-4 py-3
                        text-left text-sm text-red-500 transition
                        hover:bg-red-50 dark:hover:bg-gray-700
                      "
                    >
                      <FaSignOutAlt />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}

          </div>
        </div>
      </div>

      {/* LOWER NAVBAR */}
      <div
        data-aos="zoom-in"
        className="border-t border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800"
      >
        <div className="container mx-auto">
          <ul className="hidden items-center justify-center gap-8 py-2 sm:flex">

            {/* MAIN MENU */}
            {Menu.map((data) => (
              <li key={data.id}>
                <a
                  href={data.link}
                  onClick={
                    data.name === "Home"
                      ? onHomeClick
                      : undefined
                  }
                  className="
                    inline-block text-sm font-medium
                    text-gray-700 transition-colors duration-200
                    hover:text-orange-500
                    dark:text-gray-200 dark:hover:text-orange-400
                  "
                >
                  {data.name}
                </a>
              </li>
            ))}

            {/* TRENDING DROPDOWN */}
            <li className="group relative cursor-pointer">
              <a
                href="#"
                className="
                  flex items-center gap-[2px] py-2
                  text-gray-700 transition-colors duration-200
                  hover:text-orange-500 group-hover:text-orange-500
                  dark:text-gray-200 dark:hover:text-orange-400
                  dark:group-hover:text-orange-400
                "
              >
                Trending Products
                <FaCaretDown className="transition-transform duration-200 group-hover:rotate-180" />
              </a>

              <div
                className="
                  invisible absolute left-0 top-full z-[9999]
                  w-[180px] translate-y-2 rounded-md
                  bg-white p-2 text-gray-800 opacity-0 shadow-md
                  transition-all duration-200
                  group-hover:visible group-hover:translate-y-0
                  group-hover:opacity-100
                  group-focus-within:visible
                  group-focus-within:translate-y-0
                  group-focus-within:opacity-100
                  dark:bg-gray-900 dark:text-white
                "
              >
                <ul>
                  {DropdownLinks.map((data) => (
                    <li key={data.id}>
                      <a
                        href={data.link}
                        className="
                          block w-full rounded-md p-2
                          transition-colors duration-200
                          hover:bg-orange-500 hover:text-white
                          focus-visible:bg-orange-500
                          focus-visible:text-white focus-visible:outline-none
                          dark:hover:bg-orange-500 dark:hover:text-white
                        "
                      >
                        {data.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
