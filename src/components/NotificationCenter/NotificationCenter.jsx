
import React, { useState } from "react";
import {
  FaBell,
  FaShoppingBag,
  FaTruck,
  FaTag,
  FaCheck,
  FaCheckDouble,
  FaTrash,
  FaTimes,
  FaInfoCircle,
} from "react-icons/fa";

const NotificationCenter = ({
  notifications = [],
  unreadCount = 0,
  onMarkAsRead,
  onMarkAllAsRead,
  onDelete,
  onClearAll,
  onNotificationClick,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const formatDate = (date) => {
    if (!date) return "";

    const notificationDate = new Date(date);

    if (Number.isNaN(notificationDate.getTime())) return "";

    return notificationDate.toLocaleString("id-ID", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getIcon = (type) => {
    switch (type) {
      case "order":
        return <FaShoppingBag />;

      case "shipping":
        return <FaTruck />;

      case "promo":
        return <FaTag />;

      default:
        return <FaInfoCircle />;
    }
  };

  const getIconStyle = (type) => {
    switch (type) {
      case "order":
        return "bg-orange-100 text-orange-500 dark:bg-orange-900/30";

      case "shipping":
        return "bg-blue-100 text-blue-500 dark:bg-blue-900/30";

      case "promo":
        return "bg-green-100 text-green-600 dark:bg-green-900/30";

      default:
        return "bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-300";
    }
  };

  const handleNotificationClick = (notification) => {
    if (!notification.read) {
      onMarkAsRead?.(notification.id);
    }

    onNotificationClick?.(notification);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      {/* NOTIFICATION BELL */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="relative flex h-10 w-10 items-center justify-center rounded-full text-gray-700 transition hover:bg-orange-50 hover:text-orange-500 dark:text-white dark:hover:bg-gray-800"
        aria-label="Open notifications"
        aria-expanded={isOpen}
      >
        <FaBell className="text-lg" />

        {unreadCount > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1 text-[10px] font-bold text-white ring-2 ring-white dark:ring-gray-900">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </button>

      {/* DROPDOWN */}
      {isOpen && (
        <>
          {/* BACKDROP FOR MOBILE */}
          <button
            type="button"
            aria-label="Close notifications"
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-[998] cursor-default bg-black/20 sm:bg-transparent"
          />

          <div className="absolute right-0 top-14 z-[999] w-[min(360px,calc(100vw-24px))] overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-2xl dark:border-gray-700 dark:bg-gray-900">
            {/* HEADER */}
            <div className="flex items-center justify-between border-b border-gray-100 px-4 py-4 dark:border-gray-700">
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white">
                  Notifications
                </h3>

                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  {unreadCount} unread notification(s)
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-full p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-gray-800 dark:hover:text-white"
                aria-label="Close"
              >
                <FaTimes />
              </button>
            </div>

            {/* ACTIONS */}
            {notifications.length > 0 && (
              <div className="flex items-center justify-between border-b border-gray-100 px-4 py-2 dark:border-gray-700">
                <button
                  type="button"
                  onClick={onMarkAllAsRead}
                  disabled={unreadCount === 0}
                  className="flex items-center gap-2 text-xs font-semibold text-orange-500 transition hover:text-orange-600 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <FaCheckDouble />
                  Mark all as read
                </button>

                <button
                  type="button"
                  onClick={onClearAll}
                  className="flex items-center gap-2 text-xs font-semibold text-gray-400 transition hover:text-red-500"
                >
                  <FaTrash />
                  Clear all
                </button>
              </div>
            )}

            {/* NOTIFICATION LIST */}
            <div className="max-h-[420px] overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="flex flex-col items-center px-5 py-12 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-orange-50 dark:bg-gray-800">
                    <FaBell className="text-2xl text-orange-400" />
                  </div>

                  <h4 className="font-semibold text-gray-800 dark:text-white">
                    No Notifications
                  </h4>

                  <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                    You're all caught up! New updates will appear here.
                  </p>
                </div>
              ) : (
                <div>
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`group relative border-b border-gray-100 transition last:border-b-0 dark:border-gray-700 ${
                        notification.read
                          ? "bg-white dark:bg-gray-900"
                          : "bg-orange-50/70 dark:bg-orange-900/10"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          handleNotificationClick(notification)
                        }
                        className="flex w-full gap-3 px-4 py-4 text-left transition hover:bg-gray-50 dark:hover:bg-gray-800"
                      >
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${getIconStyle(
                            notification.type
                          )}`}
                        >
                          {getIcon(notification.type)}
                        </div>

                        <div className="min-w-0 flex-1 pr-2">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="text-sm font-bold text-gray-900 dark:text-white">
                              {notification.title}
                            </h4>

                            {!notification.read && (
                              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-orange-500" />
                            )}
                          </div>

                          <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-gray-300">
                            {notification.message}
                          </p>

                          <p className="mt-2 text-[11px] text-gray-400">
                            {formatDate(notification.date)}
                          </p>
                        </div>
                      </button>

                      {/* INDIVIDUAL ACTIONS */}
                      <div className="absolute bottom-3 right-3 hidden items-center gap-2 bg-white pl-2 group-hover:flex dark:bg-gray-900">
                        {!notification.read && (
                          <button
                            type="button"
                            onClick={() =>
                              onMarkAsRead?.(notification.id)
                            }
                            title="Mark as read"
                            className="rounded p-1.5 text-gray-400 transition hover:bg-orange-50 hover:text-orange-500 dark:hover:bg-gray-800"
                          >
                            <FaCheck size={11} />
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => onDelete?.(notification.id)}
                          title="Delete notification"
                          className="rounded p-1.5 text-gray-400 transition hover:bg-red-50 hover:text-red-500 dark:hover:bg-gray-800"
                        >
                          <FaTrash size={11} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* FOOTER */}
            <div className="border-t border-gray-100 px-4 py-3 text-center dark:border-gray-700">
              <p className="text-xs text-gray-400">
                Shopsy Notification Center
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default NotificationCenter;
