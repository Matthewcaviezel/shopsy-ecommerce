
import React from "react";
import { IoCloseOutline } from "react-icons/io5";
import { FaShoppingBag } from "react-icons/fa";

const Popup = ({
  orderPopup,
  setOrderPopup,
  cartItems = [],
}) => {
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const formatPrice = (price) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(price);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Saat ini checkout masih berupa tampilan frontend.
    // Belum ada backend atau sistem pembayaran.
    setOrderPopup(false);
  };

  if (!orderPopup) return null;

  return (
    <div className="fixed inset-0 z-[1100] flex items-center justify-center px-4 py-6">

      {/* OVERLAY */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => setOrderPopup(false)}
      />

      {/* CHECKOUT MODAL */}
      <div className="relative z-10 max-h-[90vh] w-full max-w-[480px] overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl dark:bg-gray-900">

        {/* HEADER */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <FaShoppingBag className="text-orange-500" />
              <span className="text-sm font-semibold text-orange-500">
                SHOPSY CHECKOUT
              </span>
            </div>

            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Order Details
            </h1>
          </div>

          <button
            onClick={() => setOrderPopup(false)}
            className="rounded-full p-2 transition-colors hover:bg-gray-100 dark:hover:bg-gray-800"
            aria-label="Close checkout"
          >
            <IoCloseOutline className="text-2xl text-gray-600 dark:text-white" />
          </button>
        </div>

        {/* ORDER SUMMARY */}
        <div className="mb-6 rounded-xl bg-gray-50 p-4 dark:bg-gray-800">
          <h2 className="mb-4 font-semibold text-gray-900 dark:text-white">
            Your Order ({cartItems.reduce((sum, item) => sum + item.quantity, 0)} items)
          </h2>

          {cartItems.length === 0 ? (
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Your cart is currently empty.
            </p>
          ) : (
            <div className="max-h-48 space-y-3 overflow-y-auto">
              {cartItems.map((item) => (
                <div
                  key={`${item.id}-${item.selectedSize || "none"}-${item.selectedColor || "none"}`}
                  className="flex items-center gap-3"
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    className="h-14 w-14 rounded-lg object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-gray-900 dark:text-white">
                      {item.title}
                    </p>

                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Qty: {item.quantity}
                      {item.selectedSize ? ` · Size: ${item.selectedSize}` : ""}
                    </p>
                  </div>

                  <p className="text-sm font-semibold text-orange-500">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="mt-4 flex justify-between border-t border-gray-200 pt-4 dark:border-gray-700">
            <span className="font-semibold text-gray-700 dark:text-gray-200">
              Subtotal
            </span>

            <span className="font-bold text-orange-500">
              {formatPrice(subtotal)}
            </span>
          </div>
        </div>

        {/* CUSTOMER FORM */}
        <form onSubmit={handleSubmit}>
          <h2 className="mb-4 font-semibold text-gray-900 dark:text-white">
            Customer Information
          </h2>

          <input
            type="text"
            placeholder="Full Name"
            required
            className="mb-3 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-orange-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
          />

          <input
            type="email"
            placeholder="Email Address"
            required
            className="mb-3 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-orange-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
          />

          <textarea
            placeholder="Shipping Address"
            rows="3"
            required
            className="mb-4 w-full resize-none rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-orange-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
          />

          <button
            type="submit"
            disabled={cartItems.length === 0}
            className="
              w-full rounded-full bg-orange-500 py-3
              font-semibold text-white transition-all
              hover:bg-orange-600 hover:shadow-lg
              disabled:cursor-not-allowed disabled:bg-gray-400
            "
          >
            Continue
          </button>

          <p className="mt-3 text-center text-xs text-gray-400">
            Demo checkout only. No payment or order will be processed.
          </p>
        </form>
      </div>
    </div>
  );
};

export default Popup;
