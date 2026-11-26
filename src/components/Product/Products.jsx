
import React, { useState } from "react";
import { FaStar } from "react-icons/fa";
import { ProductsData } from "../../data/products";

const Products = ({
  searchQuery = "",
  sectionId,
  showControls = true,
}) => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    "Women",
    "Men",
    "Kids",
    "Accessories",
  ];

  // Filter berdasarkan kategori dan pencarian
  const filteredProducts = ProductsData.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    const matchesSearch = product.title
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // Format harga ke Rupiah
  const formatPrice = (price) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  // Reset kategori
  const resetCategory = () => {
    setSelectedCategory("All");
  };

  return (
    <div
      id={sectionId}
      className="mt-14 mb-12 scroll-mt-24"
    >
      <div className="container mx-auto">

        {/* HEADER */}
        <div className="text-center mb-8">
          <p className="text-sm text-gray-500">
            Top Selling Products
          </p>

          <h1 className="text-3xl font-bold">
            Products
          </h1>
        </div>

        {/* CATEGORY FILTER */}
        {showControls && (
          <div className="mb-10 flex flex-col items-center justify-center text-center">

            {/* Title */}
            <h2 className="text-xl font-semibold mb-5">
              Shop By Category
            </h2>

            {/* Category Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3 mb-5">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-7 py-3 text-sm font-medium transition-all duration-300 ${
                    selectedCategory === category
                      ? "bg-orange-500 text-white shadow-md"
                      : "bg-gray-100 text-gray-800 hover:bg-orange-100"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Reset Filter */}
            <button
              onClick={resetCategory}
              className="text-orange-500 hover:text-orange-700 font-medium transition-colors"
            >
              Reset Filter
            </button>

          </div>
        )}

        {/* PRODUCT COUNT */}
        <div className="mb-5 text-center text-sm text-gray-500">
          Showing {filteredProducts.length} of{" "}
          {ProductsData.length} products
        </div>

        {/* PRODUCT LIST */}
        {filteredProducts.length > 0 ? (
          <div
            className="
              grid grid-cols-1
              sm:grid-cols-3
              md:grid-cols-4
              lg:grid-cols-5
              place-items-center
              gap-5
              px-4
              sm:px-8
              lg:px-12
              xl:px-16
            "
          >
            {filteredProducts.map((data) => (
              <div
                key={data.id}
                className="w-full space-y-3"
              >
                {/* Product Image */}
                <img
                  src={data.img}
                  alt={data.title}
                  className="h-[220px] w-full rounded-md object-cover"
                />

                {/* Product Information */}
                <div className="space-y-1">
                  <h3 className="font-semibold">
                    {data.title}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {data.category} / {data.color}
                  </p>

                  <p className="font-medium">
                    {formatPrice(data.price)}
                  </p>

                  <div className="flex items-center gap-1">
                    <FaStar className="text-yellow-400" />
                    <span className="text-sm">
                      {data.rating}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* EMPTY STATE */
          <div className="py-12 text-center">
            <h3 className="text-xl font-semibold mb-2">
              No Products Found
            </h3>

            <p className="text-gray-500 mb-4">
              Try selecting another category or search keyword.
            </p>

            <button
              onClick={resetCategory}
              className="rounded-full bg-orange-500 px-6 py-2 text-white hover:bg-orange-600"
            >
              Show All Products
            </button>
          </div>
        )}

        {/* VIEW ALL BUTTON */}
        <div className="flex justify-center mt-10">
          <button
            onClick={resetCategory}
            className="rounded-full border-2 border-orange-500 px-6 py-2 text-orange-500 transition-all hover:bg-orange-500 hover:text-white"
          >
            View All Products
          </button>
        </div>

      </div>
    </div>
  );
};

export default Products;
