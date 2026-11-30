import React, { useMemo, useState } from "react";
import {
  FaBox,
  FaSearch,
  FaArrowRight,
  FaShoppingBag,
  FaCalendarAlt,
  FaChevronDown,
} from "react-icons/fa";

const OrderHistory = ({
  orders = [],
  onTrackOrder = () => {},
  onBack = () => {},
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const safeOrders = Array.isArray(orders) ? orders : [];

  // FORMAT HARGA
  const formatPrice = (price) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(Number(price) || 0);
  };

  // FORMAT TANGGAL
  const formatDate = (date) => {
    if (!date) return "-";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "-";
    }

    return parsedDate.toLocaleString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // STATUS BADGE
  const getStatusStyle = (status) => {
    switch (status) {
      case "Processing":
        return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400";

      case "Shipped":
        return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400";

      case "Delivered":
        return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400";

      case "Cancelled":
        return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400";

      default:
        return "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300";
    }
  };

  // FILTER DAN SEARCH ORDER
  const filteredOrders = useMemo(() => {
    return safeOrders
      .filter((order) => {
        const orderId = String(order.id || "").toLowerCase();

        const matchesSearch = orderId.includes(
          searchQuery.trim().toLowerCase()
        );

        const currentStatus = order.status || "Processing";

        const matchesStatus =
          statusFilter === "All" ||
          currentStatus === statusFilter;

        return matchesSearch && matchesStatus;
      })
      .sort((a, b) => {
        return (
          new Date(b.date || 0).getTime() -
          new Date(a.date || 0).getTime()
        );
      });
  }, [safeOrders, searchQuery, statusFilter]);

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 dark:bg-gray-900">
      <div className="mx-auto max-w-5xl">

        {/* BACK TO SHOPPING */}
        <button
          type="button"
          onClick={onBack}
          className="mb-6 flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-orange-500 dark:text-gray-400"
        >
          <span>←</span>
          Back to Shopping
        </button>

        {/* PAGE HEADER */}
        <div className="mb-8">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-2xl text-orange-500 dark:bg-orange-900/30">
              <FaBox />
            </div>

            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                My Orders
              </h1>

              <p className="mt-1 text-gray-500 dark:text-gray-400">
                View and track all your purchases.
              </p>
            </div>
          </div>
        </div>

        {/* SEARCH AND FILTER */}
        <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

          {/* SEARCH ORDER */}
          <div className="relative">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="text"
              value={searchQuery}
              onChange={(event) =>
                setSearchQuery(event.target.value)
              }
              placeholder="Search Order ID..."
              className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-orange-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
            />
          </div>

          {/* STATUS FILTER */}
          <div className="relative">
            <FaChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <select
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value)
              }
              className="w-full appearance-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-orange-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
            >
              <option value="All">All Orders</option>
              <option value="Processing">Processing</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        {/* ORDER COUNT */}
        <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
          Showing {filteredOrders.length} of {safeOrders.length} orders
        </p>

        {/* ORDER LIST */}
        {filteredOrders.length > 0 ? (
          <div className="space-y-5">
            {filteredOrders.map((order, orderIndex) => {
              const orderItems = Array.isArray(order.items)
                ? order.items
                : [];

              return (
                <div
                  key={order.id || orderIndex}
                  className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:shadow-md dark:border-gray-700 dark:bg-gray-800"
                >
                  {/* ORDER HEADER */}
                  <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 dark:border-gray-700 sm:flex-row sm:items-center">
                    <div>
                      <p className="text-xs font-medium text-gray-400">
                        ORDER ID
                      </p>

                      <h3 className="mt-1 font-bold text-gray-900 dark:text-white">
                        {order.id || "Unknown Order"}
                      </h3>

                      <p className="mt-2 flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                        <FaCalendarAlt />
                        {formatDate(order.date)}
                      </p>
                    </div>

                    <span
                      className={`w-fit rounded-full px-4 py-2 text-xs font-bold ${getStatusStyle(
                        order.status || "Processing"
                      )}`}
                    >
                      {order.status || "Processing"}
                    </span>
                  </div>

                  {/* ORDER PRODUCTS */}
                  <div className="space-y-4 p-5">
                    {orderItems.length > 0 ? (
                      orderItems.map((item, index) => (
                        <div
                          key={`${item.id || "product"}-${index}`}
                          className="flex items-center gap-4"
                        >
                          <img
                            src={
                              item.img ||
                              "https://placehold.co/100x120?text=Product"
                            }
                            alt={item.title || "Product"}
                            onError={(event) => {
                              event.currentTarget.src =
                                "https://placehold.co/100x120?text=Product";
                            }}
                            className="h-20 w-16 shrink-0 rounded-lg bg-gray-100 object-cover dark:bg-gray-700"
                          />

                          <div className="min-w-0 flex-1">
                            <h4 className="truncate font-semibold text-gray-900 dark:text-white">
                              {item.title || "Product"}
                            </h4>

                            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                              Qty: {Number(item.quantity) || 1}
                            </p>

                            {item.selectedSize && (
                              <p className="text-xs text-gray-400">
                                Size: {item.selectedSize}
                              </p>
                            )}

                            {item.selectedColor && (
                              <p className="text-xs text-gray-400">
                                Color: {item.selectedColor}
                              </p>
                            )}
                          </div>

                          <p className="shrink-0 text-sm font-bold text-gray-900 dark:text-white">
                            {formatPrice(
                              (Number(item.price) || 0) *
                                (Number(item.quantity) || 1)
                            )}
                          </p>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        No product details available.
                      </p>
                    )}

                    {/* ORDER FOOTER */}
                    <div className="flex flex-col justify-between gap-4 border-t border-gray-100 pt-5 dark:border-gray-700 sm:flex-row sm:items-center">
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          Total Payment
                        </p>

                        <p className="mt-1 text-xl font-bold text-orange-500">
                          {formatPrice(order.total)}
                        </p>
                      </div>

                      {/* TRACK ORDER BUTTON */}
                      <button
                        type="button"
                        onClick={() => onTrackOrder(order.id)}
                        className="flex items-center justify-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
                      >
                        Track Order
                        <FaArrowRight />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* EMPTY STATE */
          <div className="rounded-2xl bg-white px-5 py-16 text-center shadow-sm dark:bg-gray-800">
            <FaShoppingBag className="mx-auto mb-5 text-5xl text-gray-300" />

            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              {safeOrders.length === 0
                ? "No Orders Yet"
                : "No Orders Found"}
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-gray-500 dark:text-gray-400">
              {safeOrders.length === 0
                ? "You haven't placed any orders yet. Start shopping and your purchases will appear here."
                : "Try searching with another Order ID or changing the status filter."}
            </p>

            <button
              type="button"
              onClick={onBack}
              className="mt-6 rounded-full bg-orange-500 px-7 py-3 font-semibold text-white transition hover:bg-orange-600"
            >
              Start Shopping
            </button>
          </div>
        )}
      </div>
    </main>
  );
};

export default OrderHistory;