
import React, { useState } from "react";
import { FaStar } from "react-icons/fa";
import { ProductsData } from "../../data/products";

const Products = ({
  searchQuery = "",
  sectionId,
  showControls = true,
  onSelectProduct,
}) => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    "Women",
    "Men",
    "Kids",
    "Accessories",
  ];

  // Filter kategori dan pencarian
  const filteredProducts = ProductsData.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    const matchesSearch = product.title
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // Format harga Rupiah
  const formatPrice = (price) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  const resetCategory = () => {
    setSelectedCategory("All");
  };

  return (
    <div id={sectionId} className="mb-12 mt-14 scroll-mt-24">
      <div className="container mx-auto">

        {/* HEADER */}
        <div className="mb-8 text-center">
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
            <h2 className="mb-5 text-xl font-semibold">
              Shop By Category
            </h2>

            <div className="mb-5 flex flex-wrap items-center justify-center gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-7 py-3 text-sm font-medium transition-all duration-300 ${
                    selectedCategory === category
                      ? "bg-orange-500 text-white shadow-md"
                      : "bg-gray-100 text-gray-800 hover:bg-orange-100 dark:bg-gray-800 dark:text-white"
                  }`}
                >
                  {category}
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
        <div className="mb-5 text-center text-sm text-gray-500">
          Showing {filteredProducts.length} of {ProductsData.length} products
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
            {filteredProducts.map((data) => (
              <button
                key={data.id}
                type="button"
                onClick={() => onSelectProduct?.(data)}
                className="
                  w-full space-y-3 text-left
                  transition-transform duration-300
                  hover:-translate-y-1
                  focus:outline-none focus:ring-2
                  focus:ring-orange-500 focus:ring-offset-2
                "
              >
                <img
                  src={data.img}
                  alt={data.title}
                  className="h-[220px] w-full rounded-md object-cover"
                />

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
              </button>
            ))}
          </div>
        ) : (
          <div className="py-12 text-center">
            <h3 className="mb-2 text-xl font-semibold">
              No Products Found
            </h3>

            <p className="mb-4 text-gray-500">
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
