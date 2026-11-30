
import React, { useEffect, useMemo, useState } from "react";
import {
  FaStar,
  FaHeart,
  FaRegHeart,
  FaRedo,
} from "react-icons/fa";

const API_URL = "https://dummyjson.com/products?limit=100";

const Products = ({
  searchQuery = "",
  sectionId,
  showControls = true,
  onSelectProduct,
  wishlistItems = [],
  onToggleWishlist,
}) => {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // GET PRODUCTS FROM REST API
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Failed to fetch products from API.");
      }

      const result = await response.json();

      // Convert API data to the format used by this project
      const formattedProducts = result.products.map((item) => ({
        ...item,
        img: item.thumbnail || item.images?.[0] || "",
        color: "Default",
      }));

      setProducts(formattedProducts);
    } catch (err) {
      console.error("API Error:", err);
      setError("Unable to load products. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  // FETCH WHEN COMPONENT LOADS
  useEffect(() => {
    fetchProducts();
  }, []);

  // GET CATEGORIES FROM API
  const categories = useMemo(() => {
    const apiCategories = [
      ...new Set(products.map((product) => product.category)),
    ];

    return ["All", ...apiCategories];
  }, [products]);

  // FILTER PRODUCTS
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" ||
        product.category === selectedCategory;

      const matchesSearch =
        product.title
          ?.toLowerCase()
          .includes(searchQuery.trim().toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [products, selectedCategory, searchQuery]);

  // FORMAT PRICE - DUMMYJSON USES USD
  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 2,
    }).format(Number(price) || 0);
  };

  // RESET CATEGORY
  const resetCategory = () => {
    setSelectedCategory("All");
  };

  // CHECK WISHLIST
  const isWishlisted = (productId) => {
    return wishlistItems.some(
      (item) => item.id === productId
    );
  };

  // LOADING
  if (loading) {
    return (
      <div
        id={sectionId}
        className="flex min-h-[400px] items-center justify-center"
      >
        <div className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-orange-500" />

          <p className="font-medium text-gray-500 dark:text-gray-400">
            Loading products from API...
          </p>
        </div>
      </div>
    );
  }

  // ERROR
  if (error) {
    return (
      <div
        id={sectionId}
        className="flex min-h-[400px] flex-col items-center justify-center px-4 text-center"
      >
        <h2 className="mb-3 text-xl font-bold text-gray-900 dark:text-white">
          Something went wrong
        </h2>

        <p className="mb-5 text-gray-500 dark:text-gray-400">
          {error}
        </p>

        <button
          onClick={fetchProducts}
          className="flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600"
        >
          <FaRedo />
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div
      id={sectionId}
      className="mb-12 mt-14 scroll-mt-24"
    >
      <div className="container mx-auto">

        {/* HEADER */}
        <div className="mb-8 text-center">
          <p className="text-sm text-gray-500">
            Products from REST API
          </p>

          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Products
          </h1>
        </div>

        {/* CATEGORY FILTER */}
        {showControls && (
          <div className="mb-10 flex flex-col items-center justify-center text-center">
            <h2 className="mb-5 text-xl font-semibold text-gray-900 dark:text-white">
              Shop By Category
            </h2>

            <div className="mb-5 flex flex-wrap items-center justify-center gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-6 py-3 text-sm font-medium capitalize transition-all duration-300 ${
                    selectedCategory === category
                      ? "bg-orange-500 text-white shadow-md"
                      : "bg-gray-100 text-gray-800 hover:bg-orange-100 dark:bg-gray-800 dark:text-white"
                  }`}
                >
                  {category.replaceAll("-", " ")}
                </button>
              ))}
            </div>

            <button
              onClick={resetCategory}
              className="font-medium text-orange-500 transition-colors hover:text-orange-700"
            >
              Reset Filter
            </button>
          </div>
        )}

        {/* PRODUCT COUNT */}
        <div className="mb-5 text-center text-sm text-gray-500 dark:text-gray-400">
          Showing {filteredProducts.length} of {products.length} products
        </div>

        {/* PRODUCT LIST */}
        {filteredProducts.length > 0 ? (
          <div
            className="
              grid grid-cols-1
              gap-5 px-4
              place-items-center
              sm:grid-cols-3 sm:px-8
              md:grid-cols-4
              lg:grid-cols-5 lg:px-12
              xl:px-16
            "
          >
            {filteredProducts.map((data) => {
              const favorite = isWishlisted(data.id);

              return (
                <div
                  key={data.id}
                  className="
                    group relative w-full
                    space-y-3 text-left
                    transition-transform duration-300
                    hover:-translate-y-1
                  "
                >
                  {/* PRODUCT IMAGE */}
                  <div className="relative overflow-hidden rounded-md bg-gray-100 dark:bg-gray-800">
                    <button
                      type="button"
                      onClick={() => onSelectProduct?.(data)}
                      className="block w-full focus:outline-none focus:ring-2 focus:ring-orange-500"
                    >
                      <img
                        src={data.img}
                        alt={data.title}
                        className="h-[220px] w-full rounded-md object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </button>

                    {/* WISHLIST BUTTON */}
                    <button
                      type="button"
                      onClick={() => onToggleWishlist?.(data)}
                      className={`absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition-all duration-300 hover:scale-110 ${
                        favorite
                          ? "text-red-500"
                          : "text-gray-500 hover:text-red-500"
                      }`}
                      aria-label={
                        favorite
                          ? "Remove from Wishlist"
                          : "Add to Wishlist"
                      }
                      title={
                        favorite
                          ? "Remove from Wishlist"
                          : "Add to Wishlist"
                      }
                    >
                      {favorite ? (
                        <FaHeart className="text-lg" />
                      ) : (
                        <FaRegHeart className="text-lg" />
                      )}
                    </button>
                  </div>

                  {/* PRODUCT INFORMATION */}
                  <button
                    type="button"
                    onClick={() => onSelectProduct?.(data)}
                    className="block w-full space-y-1 text-left focus:outline-none"
                  >
                    <h3 className="font-semibold text-gray-900 transition-colors group-hover:text-orange-500 dark:text-white">
                      {data.title}
                    </h3>

                    <p className="text-sm capitalize text-gray-500 dark:text-gray-400">
                      {data.category}
                    </p>

                    <p className="font-medium text-gray-900 dark:text-white">
                      {formatPrice(data.price)}
                    </p>

                    {/* RATING */}
                    <div className="flex items-center gap-1">
                      <FaStar className="text-yellow-400" />

                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        {Number(data.rating || 0).toFixed(1)}
                      </span>

                      <span className="text-xs text-gray-400">
                        ({data.reviews?.length || 0} reviews)
                      </span>
                    </div>

                    {/* STOCK */}
                    <p
                      className={`text-xs ${
                        data.stock > 0
                          ? "text-green-600"
                          : "text-red-500"
                      }`}
                    >
                      {data.stock > 0
                        ? `${data.stock} in stock`
                        : "Out of stock"}
                    </p>
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-12 text-center">
            <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
              No Products Found
            </h3>

            <p className="mb-4 text-gray-500 dark:text-gray-400">
              Try selecting another category or search keyword.
            </p>

            <button
              onClick={resetCategory}
              className="font-medium text-orange-500 hover:text-orange-700"
            >
              Show All Products
            </button>
          </div>
        )}

        {/* VIEW ALL PRODUCTS */}
        <div className="mt-10 flex justify-center">
          <button
            onClick={resetCategory}
            className="rounded-full bg-orange-500 px-6 py-3 font-medium text-white transition-colors hover:bg-orange-600"
          >
            View All Products
          </button>
        </div>
      </div>
    </div>
  );
};

export default Products;
