
import React, { useMemo, useState } from "react";

import {
  FaStar,
  FaRegStar,
  FaArrowLeft,
  FaHeart,
  FaRegHeart,
  FaShoppingBag,
  FaMinus,
  FaPlus,
  FaTruck,
  FaShieldAlt,
  FaUndo,
  FaUserCircle,
  FaPaperPlane,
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

  const [selectedSize, setSelectedSize] = useState("M");

  const [selectedColor, setSelectedColor] = useState(
    product.color || "Default"
  );

  const [activeImage, setActiveImage] = useState(product.img);

  const [addedMessage, setAddedMessage] = useState(false);

  // =====================================
  // REVIEW STORAGE
  // =====================================

  const reviewStorageKey = `shopsy-reviews-${product.id || product.title}`;

  const [reviews, setReviews] = useState(() => {
    try {
      const savedReviews = localStorage.getItem(reviewStorageKey);

      return savedReviews ? JSON.parse(savedReviews) : [];
    } catch (error) {
      console.error("Failed to load reviews:", error);
      return [];
    }
  });

  const [reviewName, setReviewName] = useState("");
  const [reviewComment, setReviewComment] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewMessage, setReviewMessage] = useState("");

  // =====================================
  // PRODUCT OPTIONS
  // =====================================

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

  const isAccessory = product.category === "Accessories";

  // =====================================
  // PRICE FORMAT
  // =====================================

  const formatPrice = (price) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(Number(price) || 0);
  };

  // =====================================
  // RATING CALCULATION
  // =====================================

  const averageRating = useMemo(() => {
    if (reviews.length === 0) {
      return Number(product.rating) || 0;
    }

    const totalRating = reviews.reduce(
      (total, review) => total + Number(review.rating),
      0
    );

    return totalRating / reviews.length;
  }, [reviews, product.rating]);

  const displayedRating = averageRating.toFixed(1);

  const ratingDistribution = [5, 4, 3, 2, 1].map((star) => {
    const count = reviews.filter(
      (review) => Number(review.rating) === star
    ).length;

    const percentage =
      reviews.length > 0
        ? (count / reviews.length) * 100
        : 0;

    return {
      star,
      count,
      percentage,
    };
  });

  // =====================================
  // QUANTITY
  // =====================================

  const increaseQuantity = () => {
    setQuantity((prev) => prev + 1);
  };

  const decreaseQuantity = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  // =====================================
  // ADD TO CART
  // =====================================

  const handleAddToCart = () => {
    onAddToCart(
      product,
      quantity,
      isAccessory ? "" : selectedSize,
      selectedColor
    );

    setAddedMessage(true);

    setTimeout(() => {
      setAddedMessage(false);
    }, 2500);
  };

  // =====================================
  // SUBMIT REVIEW
  // =====================================

  const handleSubmitReview = (e) => {
    e.preventDefault();

    if (!reviewComment.trim()) {
      setReviewMessage("Please write your review first.");
      return;
    }

    const newReview = {
      id: `REV-${Date.now()}`,
      name: reviewName.trim() || "Anonymous",
      rating: reviewRating,
      comment: reviewComment.trim(),
      date: new Date().toISOString(),
    };

    const updatedReviews = [newReview, ...reviews];

    try {
      localStorage.setItem(
        reviewStorageKey,
        JSON.stringify(updatedReviews)
      );

      setReviews(updatedReviews);
      setReviewName("");
      setReviewComment("");
      setReviewRating(5);
      setReviewMessage("Your review has been submitted successfully!");
    } catch (error) {
      console.error("Failed to save review:", error);
      setReviewMessage("Unable to save your review. Please try again.");
    }
  };

  // =====================================
  // STAR DISPLAY
  // =====================================

  const renderStars = (rating, size = "text-sm") => {
    return (
      <div className={`flex items-center gap-1 ${size}`}>
        {[1, 2, 3, 4, 5].map((star) => (
          <FaStar
            key={star}
            className={
              star <= Math.round(Number(rating))
                ? "text-yellow-400"
                : "text-gray-300 dark:text-gray-600"
            }
          />
        ))}
      </div>
    );
  };

  // =====================================
  // REVIEW DATE
  // =====================================

  const formatReviewDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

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

            {/* IMAGE THUMBNAIL */}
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

            <p className="mb-2 text-sm font-medium uppercase tracking-widest text-orange-500">
              {product.category}
            </p>

            <h1 className="mb-3 text-3xl font-bold sm:text-4xl">
              {product.title}
            </h1>

            {/* PRODUCT RATING */}
            <div className="mb-5 flex flex-wrap items-center gap-3">
              {renderStars(averageRating, "text-base")}

              <span className="font-semibold text-gray-800 dark:text-white">
                {displayedRating} / 5.0
              </span>

              <span className="text-sm text-gray-500 dark:text-gray-400">
                ({reviews.length} customer reviews)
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
                <h3 className="font-semibold">Color:</h3>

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

                  <button
                    type="button"
                    className="text-sm text-orange-500"
                  >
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
              <button
                onClick={handleAddToCart}
                className="flex flex-1 items-center justify-center gap-3 rounded-full bg-orange-500 px-6 py-4 font-semibold text-white transition-all hover:bg-orange-600"
              >
                <FaShoppingBag />
                Add to Cart
              </button>

              <button
                onClick={onToggleWishlist}
                className={`flex items-center justify-center gap-2 rounded-full border px-6 py-4 transition-all ${
                  isWishlisted
                    ? "border-red-500 bg-red-50 text-red-500 dark:bg-red-900/20"
                    : "border-gray-300 hover:border-red-500 hover:text-red-500 dark:border-gray-600"
                }`}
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

              <div className="space-y-2 text-sm leading-7 text-gray-500 dark:text-gray-400">
                <p>Product Name: {product.title}</p>
                <p>Category: {product.category}</p>
                <p>Color: {selectedColor}</p>
                <p>Rating: {displayedRating} / 5.0</p>
                <p>Price: {formatPrice(product.price)}</p>
              </div>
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

        {/* =====================================
            CUSTOMER REVIEWS SECTION
        ====================================== */}

        <section
          id="product-reviews"
          className="mt-20 border-t border-gray-200 pt-10 dark:border-gray-700"
        >
          <div className="mb-8">
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-orange-500">
              Customer Feedback
            </p>

            <h2 className="text-2xl font-bold sm:text-3xl">
              Ratings & Reviews
            </h2>

            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              See what customers think about this product.
            </p>
          </div>

          {/* RATING SUMMARY */}
          <div className="mb-10 grid grid-cols-1 gap-8 rounded-2xl bg-gray-50 p-6 dark:bg-gray-800 md:grid-cols-2">

            {/* AVERAGE RATING */}
            <div className="flex flex-col items-center justify-center border-b border-gray-200 pb-6 dark:border-gray-700 md:border-b-0 md:border-r md:pb-0">
              <p className="text-5xl font-bold text-gray-900 dark:text-white">
                {displayedRating}
              </p>

              <div className="my-3">
                {renderStars(averageRating, "text-xl")}
              </div>

              <p className="text-sm text-gray-500 dark:text-gray-400">
                Based on {reviews.length} customer reviews
              </p>
            </div>

            {/* RATING DISTRIBUTION */}
            <div className="flex flex-col justify-center gap-3">
              {ratingDistribution.map((item) => (
                <div
                  key={item.star}
                  className="flex items-center gap-3"
                >
                  <span className="w-8 text-sm font-medium">
                    {item.star} <FaStar className="inline text-yellow-400" />
                  </span>

                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                    <div
                      className="h-full rounded-full bg-yellow-400 transition-all"
                      style={{
                        width: `${item.percentage}%`,
                      }}
                    />
                  </div>

                  <span className="w-8 text-right text-xs text-gray-500 dark:text-gray-400">
                    {item.count}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* WRITE A REVIEW */}
          <div className="mb-12 rounded-2xl border border-gray-200 p-6 dark:border-gray-700">
            <h3 className="mb-2 text-xl font-bold">
              Write a Review
            </h3>

            <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">
              Share your experience with this product.
            </p>

            <form onSubmit={handleSubmitReview}>
              {/* SELECT RATING */}
              <div className="mb-6">
                <label className="mb-3 block text-sm font-semibold">
                  Your Rating
                </label>

                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewRating(star)}
                      className="text-2xl transition-transform hover:scale-110"
                      aria-label={`Rate ${star} stars`}
                    >
                      {star <= reviewRating ? (
                        <FaStar className="text-yellow-400" />
                      ) : (
                        <FaRegStar className="text-gray-300 dark:text-gray-600" />
                      )}
                    </button>
                  ))}

                  <span className="ml-2 text-sm text-gray-500 dark:text-gray-400">
                    {reviewRating} out of 5
                  </span>
                </div>
              </div>

              {/* NAME */}
              <div className="mb-5">
                <label
                  htmlFor="reviewName"
                  className="mb-2 block text-sm font-semibold"
                >
                  Your Name
                </label>

                <input
                  id="reviewName"
                  type="text"
                  value={reviewName}
                  onChange={(e) => setReviewName(e.target.value)}
                  placeholder="Enter your name (optional)"
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-orange-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                />
              </div>

              {/* COMMENT */}
              <div className="mb-5">
                <label
                  htmlFor="reviewComment"
                  className="mb-2 block text-sm font-semibold"
                >
                  Your Review
                </label>

                <textarea
                  id="reviewComment"
                  rows="4"
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Tell us about the product quality, comfort, and your experience..."
                  className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-orange-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                />
              </div>

              {/* MESSAGE */}
              {reviewMessage && (
                <p className="mb-4 text-sm text-orange-500">
                  {reviewMessage}
                </p>
              )}

              {/* SUBMIT */}
              <button
                type="submit"
                className="flex items-center justify-center gap-2 rounded-full bg-orange-500 px-7 py-3 font-semibold text-white transition hover:bg-orange-600"
              >
                <FaPaperPlane />
                Submit Review
              </button>
            </form>
          </div>

          {/* CUSTOMER REVIEW LIST */}
          <div>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-xl font-bold">
                Customer Reviews ({reviews.length})
              </h3>
            </div>

            {reviews.length > 0 ? (
              <div className="space-y-5">
                {reviews.map((review) => (
                  <div
                    key={review.id}
                    className="rounded-2xl border border-gray-200 p-6 dark:border-gray-700"
                  >
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-100 text-xl text-orange-500 dark:bg-orange-900/30">
                          <FaUserCircle />
                        </div>

                        <div>
                          <h4 className="font-semibold">
                            {review.name}
                          </h4>

                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {formatReviewDate(review.date)}
                          </p>
                        </div>
                      </div>

                      {renderStars(review.rating, "text-sm")}
                    </div>

                    <p className="mt-4 leading-7 text-gray-600 dark:text-gray-300">
                      {review.comment}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl bg-gray-50 px-5 py-12 text-center dark:bg-gray-800">
                <FaRegStar className="mx-auto mb-4 text-4xl text-gray-300 dark:text-gray-600" />

                <h4 className="text-lg font-bold">
                  No Reviews Yet
                </h4>

                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  Be the first to review this product!
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ProductDetail;
