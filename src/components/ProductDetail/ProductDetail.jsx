
import React, { useState } from "react";

import {
  FaStar,
  FaArrowLeft,
  FaHeart,
  FaRegHeart,
  FaShoppingBag,
  FaMinus,
  FaPlus,
  FaTruck,
  FaShieldAlt,
  FaUndo,
} from "react-icons/fa";

const ProductDetail = ({
  product,
  onBack,
  onAddToCart,
  cartCount = 0,
  isWishlisted = false,
  onToggleWishlist,
}) => {
  const [quantity, setQuantity] = useState(1);

  const availableSizes = ["S", "M", "L", "XL"];

  const availableColors = [
    {
      name: product.color || "Default",
      value: product.color?.toLowerCase() || "gray",
    },
    {
      name: "Black",
      value: "black",
    },
    {
      name: "White",
      value: "white",
    },
  ];

  const [selectedSize, setSelectedSize] = useState("M");

  const [selectedColor, setSelectedColor] = useState(
    product.color || "Default"
  );

  const [activeImage, setActiveImage] = useState(product.img);

  const [addedMessage, setAddedMessage] = useState(false);

  const formatPrice = (price) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  // QUANTITY
  const increaseQuantity = () => {
    setQuantity((prev) => prev + 1);
  };

  const decreaseQuantity = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  // ADD TO CART
  const handleAddToCart = () => {
    onAddToCart(
      product,
      quantity,
      product.category === "Accessories" ? null : selectedSize,
      selectedColor
    );

    setAddedMessage(true);

    setTimeout(() => {
      setAddedMessage(false);
    }, 2500);
  };

  const isAccessory = product.category === "Accessories";

  return (
    <div className="min-h-screen bg-white pb-20 text-gray-900 dark:bg-gray-900 dark:text-white">

      <div className="container mx-auto px-4 pt-6">

        {/* BACK BUTTON */}
        <button
          onClick={onBack}
          className="mb-8 flex items-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-orange-500 dark:text-gray-300"
        >
          <FaArrowLeft />
          Back to Shop
        </button>

        {/* BREADCRUMB */}
        <div className="mb-8 text-sm text-gray-400">
          Home / {product.category} /{" "}
          <span className="text-orange-500">
            {product.title}
          </span>
        </div>

        {/* PRODUCT DETAIL */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">

          {/* LEFT: PRODUCT IMAGE */}
          <div>

            <div className="overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800">
              <img
                src={activeImage}
                alt={product.title}
                className="h-[420px] w-full object-cover sm:h-[550px]"
              />
            </div>

            {/* IMAGE THUMBNAILS */}
            <div className="mt-4 flex gap-3">
              <button
                onClick={() => setActiveImage(product.img)}
                className="overflow-hidden rounded-lg border-2 border-orange-500"
              >
                <img
                  src={product.img}
                  alt={product.title}
                  className="h-20 w-20 object-cover"
                />
              </button>
            </div>

          </div>

          {/* RIGHT: PRODUCT INFORMATION */}
          <div className="flex flex-col">

            {/* CATEGORY */}
            <p className="mb-2 text-sm font-medium uppercase tracking-widest text-orange-500">
              {product.category}
            </p>

            {/* PRODUCT NAME */}
            <h1 className="mb-3 text-3xl font-bold sm:text-4xl">
              {product.title}
            </h1>

            {/* RATING */}
            <div className="mb-5 flex items-center gap-2">
              <div className="flex items-center gap-1 text-yellow-400">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FaStar key={star} />
                ))}
              </div>

              <span className="text-sm text-gray-500 dark:text-gray-400">
                {product.rating} / 5.0
              </span>
            </div>

            {/* PRICE */}
            <div className="mb-6 border-b border-gray-200 pb-6 dark:border-gray-700">
              <p className="text-3xl font-bold text-orange-500">
                {formatPrice(product.price)}
              </p>

              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Inclusive of applicable taxes
              </p>
            </div>

            {/* DESCRIPTION */}
            <div className="mb-7">
              <h3 className="mb-2 font-semibold">
                Product Description
              </h3>

              <p className="leading-7 text-gray-500 dark:text-gray-400">
                {product.description ||
                  `Discover the ${product.title} from our ${product.category} collection. Designed for everyday style and comfort, this product is a great addition to your wardrobe.`}
              </p>
            </div>

            {/* COLOR SELECTOR */}
            <div className="mb-7">
              <div className="mb-3 flex items-center gap-2">
                <h3 className="font-semibold">
                  Color:
                </h3>

                <span className="text-sm text-gray-500">
                  {selectedColor}
                </span>
              </div>

              <div className="flex flex-wrap gap-3">
                {availableColors.map((color, index) => (
                  <button
                    key={`${color.name}-${index}`}
                    onClick={() => setSelectedColor(color.name)}
                    title={color.name}
                    className={`h-9 w-9 rounded-full border-2 transition-all ${
                      selectedColor === color.name
                        ? "border-orange-500 ring-2 ring-orange-200"
                        : "border-gray-300"
                    }`}
                    style={{
                      backgroundColor:
                        color.value === "white"
                          ? "#ffffff"
                          : color.value === "black"
                          ? "#000000"
                          : color.value === "red"
                          ? "#dc2626"
                          : color.value === "pink"
                          ? "#ec4899"
                          : color.value === "yellow"
                          ? "#eab308"
                          : color.value === "brown"
                          ? "#92400e"
                          : "#9ca3af",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* SIZE SELECTOR */}
            {!isAccessory && (
              <div className="mb-7">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="font-semibold">
                    Select Size
                  </h3>

                  <button className="text-sm text-orange-500">
                    Size Guide
                  </button>
                </div>

                <div className="flex flex-wrap gap-3">
                  {availableSizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`h-12 w-12 rounded-lg border text-sm font-semibold transition-all ${
                        selectedSize === size
                          ? "border-orange-500 bg-orange-500 text-white"
                          : "border-gray-300 hover:border-orange-500 dark:border-gray-600"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* QUANTITY */}
            <div className="mb-7">
              <h3 className="mb-3 font-semibold">
                Quantity
              </h3>

              <div className="flex w-fit items-center rounded-lg border border-gray-300 dark:border-gray-600">
                <button
                  onClick={decreaseQuantity}
                  className="p-3 transition-colors hover:text-orange-500"
                  aria-label="Decrease quantity"
                >
                  <FaMinus size={12} />
                </button>

                <span className="min-w-12 text-center font-semibold">
                  {quantity}
                </span>

                <button
                  onClick={increaseQuantity}
                  className="p-3 transition-colors hover:text-orange-500"
                  aria-label="Increase quantity"
                >
                  <FaPlus size={12} />
                </button>
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="mb-6 flex flex-col gap-3 sm:flex-row">

              {/* ADD TO CART */}
              <button
                onClick={handleAddToCart}
                className="flex flex-1 items-center justify-center gap-3 rounded-full bg-orange-500 px-6 py-4 font-semibold text-white transition-all hover:bg-orange-600"
              >
                <FaShoppingBag />
                Add to Cart
              </button>

              {/* WISHLIST */}
              <button
                onClick={onToggleWishlist}
                className={`flex items-center justify-center gap-2 rounded-full border px-6 py-4 transition-all ${
                  isWishlisted
                    ? "border-red-500 bg-red-50 text-red-500 dark:bg-red-900/20"
                    : "border-gray-300 hover:border-red-500 hover:text-red-500 dark:border-gray-600"
                }`}
                aria-label={
                  isWishlisted
                    ? "Remove from Wishlist"
                    : "Add to Wishlist"
                }
                title={
                  isWishlisted
                    ? "Remove from Wishlist"
                    : "Add to Wishlist"
                }
              >
                {isWishlisted ? (
                  <FaHeart className="text-lg" />
                ) : (
                  <FaRegHeart className="text-lg" />
                )}

                <span className="text-sm font-semibold">
                  {isWishlisted ? "Saved" : "Wishlist"}
                </span>
              </button>

            </div>

            {/* ADD TO CART MESSAGE */}
            {addedMessage && (
              <div className="mb-6 rounded-lg bg-green-50 p-4 text-sm font-medium text-green-700 dark:bg-green-900/30 dark:text-green-300">
                Product successfully added to your cart!
              </div>
            )}

            {/* CART COUNT */}
            <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">
              Items in cart: {cartCount}
            </p>

            {/* BENEFITS */}
            <div className="space-y-4 border-t border-gray-200 pt-6 dark:border-gray-700">

              <div className="flex items-center gap-3">
                <FaTruck className="text-orange-500" />
                <span className="text-sm">
                  Free delivery on eligible orders
                </span>
              </div>

              <div className="flex items-center gap-3">
                <FaUndo className="text-orange-500" />
                <span className="text-sm">
                  Easy returns and exchanges
                </span>
              </div>

              <div className="flex items-center gap-3">
                <FaShieldAlt className="text-orange-500" />
                <span className="text-sm">
                  Secure shopping experience
                </span>
              </div>

            </div>

          </div>
        </div>

        {/* PRODUCT INFORMATION */}
        <div className="mt-20 border-t border-gray-200 pt-10 dark:border-gray-700">

          <h2 className="mb-6 text-2xl font-bold">
            Product Information
          </h2>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

            <div className="rounded-xl bg-gray-50 p-6 dark:bg-gray-800">
              <h3 className="mb-3 font-semibold">
                Product Details
              </h3>

              <p className="text-sm leading-7 text-gray-500 dark:text-gray-400">
                Product Name: {product.title}
                <br />
                Category: {product.category}
                <br />
                Color: {selectedColor}
                <br />
                Rating: {product.rating} / 5.0
                <br />
                Price: {formatPrice(product.price)}
              </p>
            </div>

            <div className="rounded-xl bg-gray-50 p-6 dark:bg-gray-800">
              <h3 className="mb-3 font-semibold">
                Shipping Information
              </h3>

              <p className="text-sm leading-7 text-gray-500 dark:text-gray-400">
                Shipping options and delivery estimates
                will be available during checkout.
                Please check your order details before
                completing your purchase.
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductDetail;
