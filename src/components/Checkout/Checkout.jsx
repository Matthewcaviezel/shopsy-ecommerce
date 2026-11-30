
import React, { useState } from "react";
import {
  FaArrowLeft,
  FaCheckCircle,
  FaShoppingBag,
  FaTag,
  FaTruck,
  FaClipboardList,
} from "react-icons/fa";

const Checkout = ({
  cartItems,
  onPlaceOrder,
  onBack,
  onViewOrders,
}) => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    notes: "",
  });

  const [shipping, setShipping] = useState("standard");
  const [payment, setPayment] = useState("bank");
  const [voucherInput, setVoucherInput] = useState("");
  const [discount, setDiscount] = useState(0);
  const [voucherMessage, setVoucherMessage] = useState("");
  const [placedOrder, setPlacedOrder] = useState(null);

  // =========================
  // FORMAT PRICE
  // =========================

  const formatPrice = (price) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(price);

  // =========================
  // PRICE CALCULATION
  // =========================

  const subtotal = cartItems.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  const shippingCost =
    shipping === "express" ? 30000 : 15000;

  const total = Math.max(
    0,
    subtotal + shippingCost - discount
  );

  // =========================
  // FORM INPUT
  // =========================

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =========================
  // APPLY VOUCHER
  // =========================

  const handleApplyVoucher = () => {
    const code = voucherInput.trim().toUpperCase();

    if (code === "SHOPSY10") {
      const amount = Math.round(subtotal * 0.1);

      setDiscount(amount);

      setVoucherMessage(
        "Voucher SHOPSY10 berhasil digunakan! Diskon 10%."
      );
    } else if (code === "WELCOME5") {
      const amount = Math.round(subtotal * 0.05);

      setDiscount(amount);

      setVoucherMessage(
        "Voucher WELCOME5 berhasil digunakan! Diskon 5%."
      );
    } else {
      setDiscount(0);

      setVoucherMessage(
        "Kode voucher tidak valid."
      );
    }
  };

  // =========================
  // PLACE ORDER
  // =========================

  const handleSubmit = (event) => {
    event.preventDefault();

    if (cartItems.length === 0) return;

    const order = {
      id: `SH-${Date.now()}`,
      date: new Date().toISOString(),

      customer: formData,

      items: cartItems,

      shipping,
      shippingCost,

      payment,

      subtotal,
      discount,
      total,

      status: "Processing",

      statusHistory: [
        {
          status: "Processing",
          date: new Date().toISOString(),
        },
      ],
    };

    const result = onPlaceOrder(order);

    // Only show success when the order was saved
    if (result === false) return;

    setPlacedOrder(order);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =========================
  // ORDER SUCCESS PAGE
  // =========================

  if (placedOrder) {
    return (
      <div className="min-h-screen bg-gray-50 px-4 py-16 dark:bg-gray-900">
        <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 text-center shadow-lg dark:bg-gray-800">

          {/* SUCCESS ICON */}
          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
            <FaCheckCircle className="text-4xl text-green-500" />
          </div>

          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Order Placed Successfully!
          </h1>

          <p className="mt-3 text-gray-500 dark:text-gray-400">
            Thank you for shopping with Shopsy.
            Your order has been saved.
          </p>

          {/* ORDER INFORMATION */}
          <div className="my-7 rounded-xl bg-gray-50 p-5 text-left dark:bg-gray-900">

            <div className="flex justify-between gap-3">
              <span className="text-gray-500 dark:text-gray-400">
                Order ID
              </span>

              <span className="font-bold text-gray-900 dark:text-white">
                {placedOrder.id}
              </span>
            </div>

            <div className="mt-3 flex justify-between gap-3">
              <span className="text-gray-500 dark:text-gray-400">
                Payment Method
              </span>

              <span className="font-semibold text-gray-900 dark:text-white">
                {placedOrder.payment === "bank"
                  ? "Bank Transfer"
                  : placedOrder.payment === "ewallet"
                  ? "E-Wallet"
                  : "Cash on Delivery"}
              </span>
            </div>

            <div className="mt-3 flex justify-between gap-3">
              <span className="text-gray-500 dark:text-gray-400">
                Total Payment
              </span>

              <span className="font-bold text-orange-500">
                {formatPrice(placedOrder.total)}
              </span>
            </div>

            <div className="mt-3 flex justify-between gap-3">
              <span className="text-gray-500 dark:text-gray-400">
                Order Status
              </span>

              <span className="font-semibold text-yellow-600">
                Processing
              </span>
            </div>
          </div>

          <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">
            This is a frontend order simulation.
            No actual payment has been processed.
          </p>

          {/* ACTION BUTTONS */}
          <div className="flex flex-col gap-3">

            {/* VIEW MY ORDERS */}
            <button
              type="button"
              onClick={() => {
                if (onViewOrders) {
                  onViewOrders();
                }
              }}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600 hover:shadow-lg"
            >
              <FaClipboardList />
              View My Orders
            </button>

            {/* CONTINUE SHOPPING */}
            <button
              type="button"
              onClick={onBack}
              className="w-full rounded-full border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition hover:border-orange-500 hover:text-orange-500 dark:border-gray-600 dark:text-white"
            >
              Continue Shopping
            </button>

          </div>
        </div>
      </div>
    );
  }

  // =========================
  // EMPTY CART
  // =========================

  if (cartItems.length === 0) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">

        <FaShoppingBag className="mb-5 text-6xl text-gray-300" />

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Your Cart is Empty
        </h2>

        <p className="mt-2 text-gray-500 dark:text-gray-400">
          Add some products before proceeding to checkout.
        </p>

        <button
          onClick={onBack}
          className="mt-6 rounded-full bg-orange-500 px-7 py-3 font-semibold text-white hover:bg-orange-600"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  // =========================
  // CHECKOUT PAGE
  // =========================

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10 dark:bg-gray-900">
      <div className="mx-auto max-w-6xl">

        {/* HEADER */}
        <button
          onClick={onBack}
          className="mb-7 flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-orange-500 dark:text-gray-400"
        >
          <FaArrowLeft />
          Back to Shopping
        </button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Checkout
          </h1>

          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Complete your information to place your order.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">

            {/* LEFT SIDE */}
            <div className="space-y-7 lg:col-span-2">

              {/* SHIPPING INFORMATION */}
              <section className="rounded-2xl bg-white p-6 shadow-sm dark:bg-gray-800">

                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-orange-500 dark:bg-orange-900/30">
                    <FaTruck />
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                      Shipping Information
                    </h2>

                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Enter your delivery details.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                  <div className="sm:col-span-2">
                    <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                      Full Name *
                    </label>

                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="Enter your full name"
                      required
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-orange-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                      Email Address *
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="example@email.com"
                      required
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-orange-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                      Phone Number *
                    </label>

                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="08xxxxxxxxxx"
                      required
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-orange-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                      Full Address *
                    </label>

                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="Street name, building, house number..."
                      rows="3"
                      required
                      className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-orange-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                      City *
                    </label>

                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      placeholder="Your city"
                      required
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-orange-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                      Postal Code *
                    </label>

                    <input
                      type="text"
                      name="postalCode"
                      value={formData.postalCode}
                      onChange={handleInputChange}
                      placeholder="Postal code"
                      required
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-orange-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300">
                      Order Notes (Optional)
                    </label>

                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleInputChange}
                      placeholder="Additional delivery instructions..."
                      rows="2"
                      className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-orange-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                    />
                  </div>

                </div>
              </section>

              {/* SHIPPING METHOD */}
              <section className="rounded-2xl bg-white p-6 shadow-sm dark:bg-gray-800">

                <h2 className="mb-5 text-xl font-bold text-gray-900 dark:text-white">
                  Shipping Method
                </h2>

                <div className="space-y-3">

                  <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-gray-200 p-4 transition hover:border-orange-500 dark:border-gray-700">

                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="shipping"
                        value="standard"
                        checked={shipping === "standard"}
                        onChange={(e) =>
                          setShipping(e.target.value)
                        }
                        className="accent-orange-500"
                      />

                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">
                          Standard Delivery
                        </p>

                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Estimated 3–5 business days
                        </p>
                      </div>
                    </div>

                    <span className="font-semibold text-gray-900 dark:text-white">
                      {formatPrice(15000)}
                    </span>
                  </label>

                  <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-gray-200 p-4 transition hover:border-orange-500 dark:border-gray-700">

                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="shipping"
                        value="express"
                        checked={shipping === "express"}
                        onChange={(e) =>
                          setShipping(e.target.value)
                        }
                        className="accent-orange-500"
                      />

                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">
                          Express Delivery
                        </p>

                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Estimated 1–2 business days
                        </p>
                      </div>
                    </div>

                    <span className="font-semibold text-gray-900 dark:text-white">
                      {formatPrice(30000)}
                    </span>
                  </label>

                </div>
              </section>

              {/* PAYMENT METHOD */}
              <section className="rounded-2xl bg-white p-6 shadow-sm dark:bg-gray-800">

                <h2 className="mb-5 text-xl font-bold text-gray-900 dark:text-white">
                  Payment Method
                </h2>

                <div className="space-y-3">

                  {[
                    {
                      value: "bank",
                      title: "Bank Transfer",
                      desc: "Simulated bank transfer payment",
                    },
                    {
                      value: "ewallet",
                      title: "E-Wallet",
                      desc: "Simulated digital wallet payment",
                    },
                    {
                      value: "cod",
                      title: "Cash on Delivery",
                      desc: "Pay when your order arrives",
                    },
                  ].map((method) => (
                    <label
                      key={method.value}
                      className="flex cursor-pointer items-center gap-3 rounded-xl border border-gray-200 p-4 transition hover:border-orange-500 dark:border-gray-700"
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={method.value}
                        checked={payment === method.value}
                        onChange={(e) =>
                          setPayment(e.target.value)
                        }
                        className="accent-orange-500"
                      />

                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">
                          {method.title}
                        </p>

                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {method.desc}
                        </p>
                      </div>
                    </label>
                  ))}

                </div>
              </section>
            </div>

            {/* RIGHT SIDE: ORDER SUMMARY */}
            <div className="h-fit rounded-2xl bg-white p-6 shadow-sm dark:bg-gray-800 lg:sticky lg:top-24">

              <h2 className="mb-6 text-xl font-bold text-gray-900 dark:text-white">
                Order Summary
              </h2>

              <div className="max-h-[350px] space-y-4 overflow-y-auto">

                {cartItems.map((item) => (
                  <div
                    key={`${item.id}-${item.selectedSize || "none"}-${item.selectedColor || "none"}`}
                    className="flex gap-3"
                  >
                    <img
                      src={item.img}
                      alt={item.title}
                      className="h-20 w-16 rounded-lg bg-gray-100 object-cover dark:bg-gray-700"
                    />

                    <div className="min-w-0 flex-1">

                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                        Qty: {item.quantity}
                      </p>

                      {item.selectedSize && (
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          Size: {item.selectedSize}
                        </p>
                      )}

                      {item.selectedColor && (
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          Color: {item.selectedColor}
                        </p>
                      )}

                      <p className="mt-1 font-bold text-orange-500">
                        {formatPrice(
                          item.price * item.quantity
                        )}
                      </p>

                    </div>
                  </div>
                ))}

              </div>

              {/* VOUCHER */}
              <div className="my-6 border-y border-gray-100 py-5 dark:border-gray-700">

                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white">
                  <FaTag className="text-orange-500" />
                  Discount Code
                </label>

                <div className="flex gap-2">

                  <input
                    type="text"
                    value={voucherInput}
                    onChange={(e) =>
                      setVoucherInput(e.target.value)
                    }
                    placeholder="Enter voucher"
                    className="min-w-0 flex-1 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-orange-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                  />

                  <button
                    type="button"
                    onClick={handleApplyVoucher}
                    className="rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-600"
                  >
                    Apply
                  </button>

                </div>

                {voucherMessage && (
                  <p
                    className={`mt-2 text-xs ${
                      discount > 0
                        ? "text-green-600"
                        : "text-red-500"
                    }`}
                  >
                    {voucherMessage}
                  </p>
                )}

                <p className="mt-2 text-xs text-gray-400">
                  Try SHOPSY10 or WELCOME5.
                </p>
              </div>

              {/* PRICE DETAILS */}
              <div className="space-y-3 text-sm">

                <div className="flex justify-between">
                  <span className="text-gray-500 dark:text-gray-400">
                    Subtotal
                  </span>

                  <span className="font-semibold text-gray-900 dark:text-white">
                    {formatPrice(subtotal)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500 dark:text-gray-400">
                    Shipping
                  </span>

                  <span className="font-semibold text-gray-900 dark:text-white">
                    {formatPrice(shippingCost)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500 dark:text-gray-400">
                    Discount
                  </span>

                  <span className="font-semibold text-green-600">
                    -{formatPrice(discount)}
                  </span>
                </div>

                <div className="flex justify-between border-t border-gray-200 pt-4 dark:border-gray-700">

                  <span className="text-base font-bold text-gray-900 dark:text-white">
                    Total
                  </span>

                  <span className="text-xl font-bold text-orange-500">
                    {formatPrice(total)}
                  </span>

                </div>
              </div>

              {/* PLACE ORDER BUTTON */}
              <button
                type="submit"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-orange-500 py-4 font-bold text-white transition hover:bg-orange-600 hover:shadow-lg"
              >
                Place Order
                <FaArrowLeft className="rotate-180" />
              </button>

              <p className="mt-4 text-center text-xs text-gray-400">
                By placing your order, you agree to our shopping terms.
              </p>

            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
