
import React from "react";
import {
  FaHeart,
  FaStar,
  FaTrash,
  FaShoppingBag,
  FaArrowLeft,
} from "react-icons/fa";

const Wishlist = ({
  wishlistItems = [],
  onRemove,
  onSelectProduct,
  onAddToCart,
  onBack,
}) => {
  const formatPrice = (price) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(price);

  return (
    <div className="min-h-screen bg-white pb-20 pt-8 text-gray-900 dark:bg-gray-900 dark:text-white">
      <div className="container mx-auto px-4">

        {/* BACK BUTTON */}
        <button
          onClick={onBack}
          className="mb-8 flex items-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-orange-500 dark:text-gray-300"
        >
          <FaArrowLeft />
          Back to Shop
        </button>

        {/* HEADER */}
        <div className="mb-10 text-center">
          <div className="mb-3 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-100 dark:bg-gray-800">
              <FaHeart className="text-3xl text-red-500" />
            </div>
          </div>

          <p className="mb-2 text-sm font-medium uppercase tracking-widest text-orange-500">
            Your Collection
          </p>

          <h1 className="text-3xl font-bold sm:text-4xl">
            My Wishlist
          </h1>

          <p className="mt-3 text-gray-500 dark:text-gray-400">
            Your favorite products, all in one place.
          </p>

          <p className="mt-2 text-sm font-medium text-orange-500">
            {wishlistItems.length} saved product(s)
          </p>
        </div>

        {/* EMPTY WISHLIST */}
        {wishlistItems.length === 0 ? (
          <div className="mx-auto flex max-w-lg flex-col items-center rounded-2xl bg-gray-50 px-6 py-16 text-center dark:bg-gray-800">
            <div className="mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-red-100 dark:bg-gray-700">
              <FaHeart className="text-4xl text-red-400" />
            </div>

            <h2 className="text-2xl font-bold">
              Your Wishlist is Empty
            </h2>

            <p className="mt-3 max-w-sm text-sm leading-6 text-gray-500 dark:text-gray-400">
              You haven't saved any products yet.
              Explore our collection and add your favorite items here.
            </p>

            <button
              onClick={onBack}
              className="mt-7 rounded-full bg-orange-500 px-7 py-3 font-semibold text-white transition-colors hover:bg-orange-600"
            >
              Explore Products
            </button>
          </div>
        ) : (
          <>
            {/* PRODUCT GRID */}
            <div className="grid grid-cols-1 gap-6 px-2 sm:grid-cols-2 sm:px-4 md:grid-cols-3 lg:grid-cols-4">

              {wishlistItems.map((product) => (
                <div
                  key={product.id}
                  className="group overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-gray-700 dark:bg-gray-800"
                >
                  {/* IMAGE */}
                  <div className="relative overflow-hidden bg-gray-100 dark:bg-gray-700">

                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="block w-full"
                    >
                      <img
                        src={product.img}
                        alt={product.title}
                        className="h-[260px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </button>

                    {/* REMOVE FAVORITE */}
                    <button
                      type="button"
                      onClick={() => onRemove(product)}
                      className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-red-500 shadow-md transition-all hover:scale-110 hover:bg-red-500 hover:text-white"
                      aria-label={`Remove ${product.title} from wishlist`}
                      title="Remove from Wishlist"
                    >
                      <FaHeart className="text-lg" />
                    </button>

                    {/* CATEGORY */}
                    <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-gray-700">
                      {product.category}
                    </span>
                  </div>

                  {/* PRODUCT INFORMATION */}
                  <div className="p-4">

                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="block w-full text-left"
                    >
                      <h3 className="truncate font-bold transition-colors hover:text-orange-500">
                        {product.title}
                      </h3>
                    </button>

                    <div className="mt-2 flex items-center gap-1">
                      <FaStar className="text-sm text-yellow-400" />
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {product.rating}
                      </span>
                    </div>

                    <p className="mt-3 text-lg font-bold text-orange-500">
                      {formatPrice(product.price)}
                    </p>

                    {/* ACTION BUTTONS */}
                    <div className="mt-5 flex gap-2">

                      <button
                        type="button"
                        onClick={() => onAddToCart(product)}
                        className="flex flex-1 items-center justify-center gap-2 rounded-full bg-orange-500 px-3 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
                      >
                        <FaShoppingBag />
                        Add to Cart
                      </button>

                      <button
                        type="button"
                        onClick={() => onRemove(product)}
                        className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-gray-200 text-gray-500 transition-colors hover:border-red-500 hover:bg-red-50 hover:text-red-500 dark:border-gray-600 dark:hover:bg-gray-700"
                        aria-label={`Delete ${product.title}`}
                        title="Remove"
                      >
                        <FaTrash />
                      </button>

                    </div>
                  </div>
                </div>
              ))}

            </div>
          </>
        )}

      </div>
    </div>
  );
};

export default Wishlist;
