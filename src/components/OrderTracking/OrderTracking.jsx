
import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  FaArrowLeft,
  FaBox,
  FaCheckCircle,
  FaClock,
  FaTruck,
  FaMapMarkerAlt,
  FaCreditCard,
  FaShoppingBag,
} from "react-icons/fa";

const trackingSteps = [
  {
    status: "Processing",
    title: "Order Processing",
    description: "Your order has been received and is being prepared.",
    icon: FaBox,
  },
  {
    status: "Shipped",
    title: "Order Shipped",
    description: "Your package has been handed over to the delivery service.",
    icon: FaTruck,
  },
  {
    status: "Delivered",
    title: "Order Delivered",
    description: "Your package has arrived at the destination.",
    icon: FaCheckCircle,
  },
];

const OrderTracking = ({ orders = [], onUpdateStatus }) => {
  const { orderId } = useParams();
  const navigate = useNavigate();

  const order = orders.find(
    (item) => String(item.id) === String(orderId)
  );

  const formatPrice = (price) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(Number(price) || 0);

  const formatDate = (date) => {
    if (!date) return "Waiting for update";

    return new Date(date).toLocaleString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (!order) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
        <FaBox className="mb-5 text-6xl text-gray-300" />

        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Order Not Found
        </h1>

        <p className="mt-2 text-gray-500 dark:text-gray-400">
          We couldn't find this order.
        </p>

        <button
          onClick={() => navigate("/orders")}
          className="mt-6 rounded-full bg-orange-500 px-7 py-3 font-semibold text-white"
        >
          Back to My Orders
        </button>
      </div>
    );
  }

  const currentStatus = order.status || "Processing";

  const currentStepIndex = trackingSteps.findIndex(
    (step) => step.status === currentStatus
  );

  const statusHistory = Array.isArray(order.statusHistory)
    ? order.statusHistory
    : [
        {
          status: "Processing",
          date: order.date,
        },
      ];

  const getStatusDate = (status) => {
    const historyItem = statusHistory.find(
      (item) => item.status === status
    );

    return historyItem?.date;
  };

  const nextStatus =
    currentStepIndex >= 0 &&
    currentStepIndex < trackingSteps.length - 1
      ? trackingSteps[currentStepIndex + 1].status
      : null;

  const paymentName =
    order.payment === "bank"
      ? "Bank Transfer"
      : order.payment === "ewallet"
      ? "E-Wallet"
      : "Cash on Delivery";

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10 dark:bg-gray-900">
      <div className="mx-auto max-w-5xl">
        <button
          onClick={() => navigate("/orders")}
          className="mb-7 flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-orange-500 dark:text-gray-400"
        >
          <FaArrowLeft />
          Back to My Orders
        </button>

        {/* HEADER */}
        <div className="mb-8">
          <p className="text-sm font-semibold text-orange-500">
            ORDER TRACKING
          </p>

          <h1 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
            Track Your Order
          </h1>

          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Order ID: <span className="font-bold">{order.id}</span>
          </p>
        </div>

        {/* TRACKING STATUS */}
        <section className="mb-7 rounded-2xl bg-white p-6 shadow-sm dark:bg-gray-800">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Delivery Status
              </h2>

              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Follow the progress of your package.
              </p>
            </div>

            <span className="w-fit rounded-full bg-orange-100 px-4 py-2 text-sm font-bold text-orange-600 dark:bg-orange-900/30 dark:text-orange-400">
              {currentStatus}
            </span>
          </div>

          {/* TIMELINE */}
          <div className="relative">
            {trackingSteps.map((step, index) => {
              const Icon = step.icon;
              const isCompleted =
                currentStepIndex >= 0 &&
                index <= currentStepIndex;
              const isCurrent = index === currentStepIndex;
              const stepDate = getStatusDate(step.status);

              return (
                <div
                  key={step.status}
                  className="relative flex gap-4 pb-9 last:pb-0"
                >
                  {index !== trackingSteps.length - 1 && (
                    <div
                      className={`absolute left-5 top-11 h-full w-0.5 ${
                        isCompleted && index < currentStepIndex
                          ? "bg-green-500"
                          : "bg-gray-200 dark:bg-gray-700"
                      }`}
                    />
                  )}

                  <div
                    className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                      isCompleted
                        ? "bg-green-500 text-white"
                        : "bg-gray-100 text-gray-400 dark:bg-gray-700"
                    }`}
                  >
                    <Icon />
                  </div>

                  <div className="flex-1 pt-1">
                    <div className="flex flex-col justify-between gap-1 sm:flex-row">
                      <h3
                        className={`font-bold ${
                          isCurrent
                            ? "text-orange-500"
                            : isCompleted
                            ? "text-gray-900 dark:text-white"
                            : "text-gray-400"
                        }`}
                      >
                        {step.title}
                      </h3>

                      <span className="text-xs text-gray-400">
                        {stepDate ? formatDate(stepDate) : "Pending"}
                      </span>
                    </div>

                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                      {step.description}
                    </p>

                    {isCurrent && (
                      <span className="mt-2 inline-block rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-600 dark:bg-orange-900/30 dark:text-orange-400">
                        Current Status
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {currentStatus === "Cancelled" && (
            <div className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-700 dark:bg-red-900/20 dark:text-red-300">
              This order has been cancelled.
            </div>
          )}
        </section>

        {/* DEMO STATUS UPDATE */}
        {nextStatus && (
          <section className="mb-7 rounded-2xl border border-dashed border-orange-300 bg-orange-50 p-5 dark:border-orange-700 dark:bg-orange-900/10">
            <p className="font-bold text-gray-900 dark:text-white">
              Development Testing
            </p>

            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
              Simulate the next delivery status. This button is for frontend testing only.
            </p>

            <button
              onClick={() => onUpdateStatus(order.id, nextStatus)}
              className="mt-4 rounded-full bg-orange-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
            >
              Simulate: {nextStatus}
            </button>
          </section>
        )}

        {currentStatus === "Delivered" && (
          <div className="mb-7 rounded-2xl bg-green-50 p-5 text-green-700 dark:bg-green-900/20 dark:text-green-300">
            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-2xl" />
              <div>
                <h3 className="font-bold">Package Delivered!</h3>
                <p className="text-sm">
                  Your order has successfully arrived.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* SHIPPING INFORMATION */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
          <section className="rounded-2xl bg-white p-6 shadow-sm dark:bg-gray-800">
            <div className="mb-5 flex items-center gap-3">
              <FaMapMarkerAlt className="text-xl text-orange-500" />
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                Shipping Address
              </h2>
            </div>

            <p className="font-bold text-gray-900 dark:text-white">
              {order.customer?.fullName || "-"}
            </p>

            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              {order.customer?.address || "-"}
            </p>

            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {order.customer?.city || "-"},{" "}
              {order.customer?.postalCode || "-"}
            </p>

            <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
              {order.customer?.phone || "-"}
            </p>
          </section>

          <section className="rounded-2xl bg-white p-6 shadow-sm dark:bg-gray-800">
            <div className="mb-5 flex items-center gap-3">
              <FaCreditCard className="text-xl text-orange-500" />
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                Payment Information
              </h2>
            </div>

            <div className="flex justify-between gap-3 text-sm">
              <span className="text-gray-500 dark:text-gray-400">
                Payment Method
              </span>
              <span className="font-semibold text-gray-900 dark:text-white">
                {paymentName}
              </span>
            </div>

            <div className="mt-4 flex justify-between gap-3 text-sm">
              <span className="text-gray-500 dark:text-gray-400">
                Subtotal
              </span>
              <span className="font-semibold text-gray-900 dark:text-white">
                {formatPrice(order.subtotal)}
              </span>
            </div>

            <div className="mt-3 flex justify-between gap-3 text-sm">
              <span className="text-gray-500 dark:text-gray-400">
                Shipping
              </span>
              <span className="font-semibold text-gray-900 dark:text-white">
                {formatPrice(order.shippingCost)}
              </span>
            </div>

            <div className="mt-3 flex justify-between gap-3 text-sm">
              <span className="text-gray-500 dark:text-gray-400">
                Discount
              </span>
              <span className="font-semibold text-green-600">
                -{formatPrice(order.discount)}
              </span>
            </div>

            <div className="mt-4 flex justify-between border-t border-gray-100 pt-4 dark:border-gray-700">
              <span className="font-bold text-gray-900 dark:text-white">
                Total
              </span>
              <span className="text-lg font-bold text-orange-500">
                {formatPrice(order.total)}
              </span>
            </div>
          </section>
        </div>

        {/* ORDER ITEMS */}
        <section className="mt-7 rounded-2xl bg-white p-6 shadow-sm dark:bg-gray-800">
          <div className="mb-5 flex items-center gap-3">
            <FaShoppingBag className="text-xl text-orange-500" />
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">
              Ordered Products
            </h2>
          </div>

          <div className="space-y-4">
            {order.items?.map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                className="flex items-center gap-4"
              >
                <img
                  src={item.img}
                  alt={item.title || "Product"}
                  className="h-20 w-16 rounded-lg bg-gray-100 object-cover dark:bg-gray-700"
                />

                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    Quantity: {item.quantity}
                  </p>
                </div>

                <p className="font-bold text-gray-900 dark:text-white">
                  {formatPrice(item.price * item.quantity)}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-7 text-center">
          <button
            onClick={() => navigate("/orders")}
            className="rounded-full border border-gray-300 px-7 py-3 font-semibold text-gray-700 transition hover:border-orange-500 hover:text-orange-500 dark:border-gray-600 dark:text-gray-200"
          >
            Back to All Orders
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderTracking;
