
import React from "react";
import { IoCloseOutline } from "react-icons/io5";
import {
  FaMinus,
  FaPlus,
  FaTrash,
  FaShoppingBag,
  FaArrowRight,
} from "react-icons/fa";

const Cart = ({
  isOpen,
  onClose,
  cartItems,
  onIncrease,
  onDecrease,
  onRemove,
  onCheckout,
}) => {
  const formatPrice = (price) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(price);

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 z-[1000]">
          {/* OVERLAY */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* CART DRAWER */}
          <div
            className="
              absolute right-0 top-0 flex h-full
              w-full max-w-[450px] flex-col
              bg-white shadow-2xl
              dark:bg-gray-900
              animate-[slideIn_0.3s_ease-out]
            "
          >
            {/* HEADER */}
            <div className="flex items-center justify-between border-b border-gray-200 px-5 py-5 dark:border-gray-700">
              <div>
                <h2 className="text-xl font-bold dark:text-white">
                  My Shopping Cart
                </h2>

                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {totalItems} item(s) in your cart
                </p>
              </div>

              <button
                onClick={onClose}
                className="rounded-full p-2 transition-colors hover:bg-gray-100 dark:hover:bg-gray-800"
                aria-label="Close cart"
              >
                <IoCloseOutline className="text-2xl dark:text-white" />
              </button>
            </div>

            {/* CART CONTENT */}
            <div className="flex-1 overflow-y-auto px-5 py-5">
              {cartItems.length === 0 ? (
                /* EMPTY CART */
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-orange-100 dark:bg-gray-800">
                    <FaShoppingBag className="text-4xl text-orange-500" />
                  </div>

                  <h3 className="text-xl font-bold dark:text-white">
                    Your Cart is Empty
                  </h3>

                  <p className="mt-2 max-w-[250px] text-sm text-gray-500 dark:text-gray-400">
                    Looks like you haven't added anything to your cart yet.
                  </p>

                  <button
                    onClick={onClose}
                    className="mt-6 rounded-full bg-orange-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-orange-600"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  {cartItems.map((item) => (
                    <div
                      key={`${item.id}-${item.selectedSize || "none"}-${item.selectedColor || "none"}`}
                      className="flex gap-4 border-b border-gray-100 pb-5 dark:border-gray-700"
                    >
                      {/* PRODUCT IMAGE */}
                      <img
                        src={item.img}
                        alt={item.title}
                        className="h-28 w-24 rounded-lg bg-gray-100 object-cover dark:bg-gray-800"
                      />

                      {/* PRODUCT INFORMATION */}
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-semibold dark:text-white">
                              {item.title}
                            </h3>

                            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                              {item.category}
                            </p>
                          </div>

                          <button
                            onClick={() => onRemove(item)}
                            className="text-gray-400 transition-colors hover:text-red-500"
                            aria-label={`Remove ${item.title}`}
                          >
                            <FaTrash size={14} />
                          </button>
                        </div>

                        <div className="mt-2 space-y-1 text-xs text-gray-500 dark:text-gray-400">
                          {item.selectedSize && (
                            <p>Size: {item.selectedSize}</p>
                          )}

                          {item.selectedColor && (
                            <p>Color: {item.selectedColor}</p>
                          )}
                        </div>

                        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
                          {/* QUANTITY */}
                          <div className="flex items-center rounded-lg border border-gray-200 dark:border-gray-700">
                            <button
                              onClick={() => onDecrease(item)}
                              className="p-2 transition-colors hover:text-orange-500"
                              aria-label="Decrease quantity"
                            >
                              <FaMinus size={10} />
                            </button>

                            <span className="min-w-7 text-center text-sm font-semibold dark:text-white">
                              {item.quantity}
                            </span>

                            <button
                              onClick={() => onIncrease(item)}
                              className="p-2 transition-colors hover:text-orange-500"
                              aria-label="Increase quantity"
                            >
                              <FaPlus size={10} />
                            </button>
                          </div>

                          {/* PRICE */}
                          <p className="text-sm font-bold text-orange-500">
                            {formatPrice(item.price * item.quantity)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* CART SUMMARY */}
            {cartItems.length > 0 && (
              <div className="border-t border-gray-200 bg-gray-50 px-5 py-5 dark:border-gray-700 dark:bg-gray-800">
                <div className="mb-3 flex justify-between text-sm">
                  <span className="text-gray-500 dark:text-gray-400">
                    Subtotal
                  </span>

                  <span className="font-semibold dark:text-white">
                    {formatPrice(subtotal)}
                  </span>
                </div>

                <div className="mb-4 flex justify-between text-sm">
                  <span className="text-gray-500 dark:text-gray-400">
                    Shipping
                  </span>

                  <span className="text-gray-500 dark:text-gray-400">
                    Calculated at checkout
                  </span>
                </div>

                <div className="mb-5 flex justify-between border-t border-gray-200 pt-4 dark:border-gray-700">
                  <span className="text-lg font-bold dark:text-white">
                    Total
                  </span>

                  <span className="text-xl font-bold text-orange-500">
                    {formatPrice(subtotal)}
                  </span>
                </div>

                <button
                  onClick={onCheckout}
                  className="
                    flex w-full items-center justify-center gap-3
                    rounded-full bg-orange-500 py-4
                    font-semibold text-white
                    transition-all hover:bg-orange-600
                    hover:shadow-lg
                  "
                >
                  Proceed to Checkout
                  <FaArrowRight />
                </button>

                <button
                  onClick={onClose}
                  className="mt-3 w-full py-2 text-sm font-medium text-gray-500 transition-colors hover:text-orange-500 dark:text-gray-400"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Cart;
