import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import NotificationItem from "../components/notifications/NotificationItem";
import heroBg from "../assets/hero-bg.png";

const API_URL = "http://localhost:5000/api/notifications";

// Format notification date
const formatTime = (date) => {
  if (!date) return "";

  const notificationDate = new Date(date);
  const now = new Date();

  const difference = Math.floor((now - notificationDate) / 1000);

  if (difference < 60) return "Just now";
  if (difference < 3600) {
    return `${Math.floor(difference / 60)} minutes ago`;
  }
  if (difference < 86400) {
    return `${Math.floor(difference / 3600)} hours ago`;
  }
  if (difference < 604800) {
    return `${Math.floor(difference / 86400)} days ago`;
  }

  return notificationDate.toLocaleDateString();
};

function Notifications() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [notificationList, setNotificationList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ==========================================
  // FETCH NOTIFICATIONS FROM BACKEND
  // ==========================================

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const response = await fetch(API_URL, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to fetch notifications.");
      }

      const formattedNotifications = data.notifications.map((notification) => ({
        ...notification,
        unread:
          notification.is_read === false || Number(notification.is_read) === 0,
        time: formatTime(notification.created_at),
      }));

      setNotificationList(formattedNotifications);
    } catch (err) {
      console.error("Fetch Notifications Error:", err);
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  // ==========================================
  // NOTIFICATION COUNTS
  // ==========================================

  const unreadCount = notificationList.filter(
    (notification) => notification.unread,
  ).length;

  const filteredNotifications =
    activeFilter === "all"
      ? notificationList
      : notificationList.filter(
          (notification) => notification.type === activeFilter,
        );

  const getCount = (type) =>
    notificationList.filter((notification) => notification.type === type)
      .length;

  // ==========================================
  // MARK SINGLE NOTIFICATION AS READ
  // ==========================================

  const markAsRead = async (id) => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(`${API_URL}/${id}/read`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to mark notification as read.");
      }

      setNotificationList((previous) =>
        previous.map((notification) =>
          notification.id === id
            ? { ...notification, unread: false, is_read: 1 }
            : notification,
        ),
      );
    } catch (err) {
      console.error("Mark As Read Error:", err);
      alert(err.message);
    }
  };

  // ==========================================
  // MARK ALL NOTIFICATIONS AS READ
  // ==========================================

  const markAllAsRead = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(`${API_URL}/read-all`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to mark all as read.");
      }

      setNotificationList((previous) =>
        previous.map((notification) => ({
          ...notification,
          unread: false,
          is_read: 1,
        })),
      );
    } catch (err) {
      console.error("Mark All As Read Error:", err);
      alert(err.message);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN CONTENT */}
      <main className="min-w-0 flex-1 px-4 pb-4 pt-6 sm:px-8 sm:pb-7 sm:pt-8">
        {/* HEADER */}
        <header className="relative overflow-hidden rounded-2xl shadow-sm">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${heroBg})` }}
          />

          <div className="absolute inset-0 bg-white/30 dark:bg-gray-950/75" />

          <div className="relative z-10 flex min-h-[115px] items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-10">
            <div className="min-w-0">
              <h1 className="text-2xl font-bold leading-tight text-emerald-900 sm:text-3xl lg:text-4xl dark:text-white">
                A Cleaner, Safer, Better Tomorrow
              </h1>

              <p className="mt-2 text-sm font-medium text-emerald-700 sm:text-base dark:text-emerald-200">
                Report <span className="mx-3">•</span>
                Resolve <span className="mx-3">•</span>
                Build Together
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              {/* Notification Bell */}
              <button
                type="button"
                onClick={() =>
                  window.scrollTo({
                    top: 0,
                    behavior: "smooth",
                  })
                }
                className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-white/90 text-slate-800 shadow-sm backdrop-blur-sm transition hover:bg-white dark:bg-slate-800/90 dark:text-white"
                aria-label="Notifications"
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                    d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                  />
                </svg>

                {unreadCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[11px] font-bold text-white">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* User Card */}
              <button
                type="button"
                className="flex items-center gap-3 rounded-2xl bg-white/90 px-3 py-2.5 shadow-sm backdrop-blur-sm transition hover:bg-white dark:bg-slate-800/90"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300">
                  <span className="text-lg font-bold">A</span>
                </div>

                <div className="hidden text-left sm:block">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    Hello, Arja!
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Citizen
                  </p>
                </div>

                <svg
                  className="h-4 w-4 text-slate-700 dark:text-slate-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m6 9 6 6 6-6"
                  />
                </svg>
              </button>
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <div className="mx-auto max-w-[1500px] px-0 py-6 sm:px-2 lg:px-3">
          {/* PAGE TITLE */}
          <div className="mb-7 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
                Notifications
              </h2>

              <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
                Stay updated on your reports and community updates.
              </p>

              <p className="mt-2 text-sm text-slate-500">
                {unreadCount} unread notification
                {unreadCount !== 1 ? "s" : ""}
              </p>
            </div>

            {/* MARK ALL AS READ */}
            <button
              onClick={markAllAsRead}
              disabled={unreadCount === 0}
              className="flex w-fit items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-700 shadow-sm transition hover:border-emerald-500 hover:text-emerald-600 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <span>✓</span>
              Mark all as read
            </button>
          </div>

          {/* FILTERS */}
          <div className="mb-6 flex flex-wrap gap-2">
            {[
              {
                key: "all",
                label: "All",
                count: notificationList.length,
              },
              {
                key: "updates",
                label: "Updates",
                count: getCount("updates"),
              },
              {
                key: "messages",
                label: "Messages",
                count: getCount("messages"),
              },
              {
                key: "alerts",
                label: "Alerts",
                count: getCount("alerts"),
              },
              {
                key: "system",
                label: "System",
                count: getCount("system"),
              },
            ].map((filter) => (
              <button
                key={filter.key}
                type="button"
                onClick={() => setActiveFilter(filter.key)}
                className={`rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                  activeFilter === filter.key
                    ? "bg-emerald-600 text-white shadow-md"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:text-emerald-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                }`}
              >
                {filter.label}

                <span
                  className={`ml-2 rounded-full px-2 py-0.5 text-xs ${
                    activeFilter === filter.key
                      ? "bg-white/20 text-white"
                      : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                  }`}
                >
                  {filter.count}
                </span>
              </button>
            ))}
          </div>

          {/* MAIN CONTENT */}
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
            {/* NOTIFICATION LIST */}
            <div className="space-y-4">
              {loading ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
                  <p className="text-slate-600 dark:text-slate-300">
                    Loading notifications...
                  </p>
                </div>
              ) : error ? (
                <div className="rounded-2xl border border-red-200 bg-red-50 p-10 text-center dark:border-red-900 dark:bg-red-950/20">
                  <h3 className="text-lg font-semibold text-red-700 dark:text-red-400">
                    Unable to load notifications
                  </h3>

                  <p className="mt-2 text-sm text-red-600 dark:text-red-300">
                    {error}
                  </p>

                  <button
                    onClick={fetchNotifications}
                    className="mt-4 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-emerald-700"
                  >
                    Try Again
                  </button>
                </div>
              ) : filteredNotifications.length > 0 ? (
                filteredNotifications.map((notification) => (
                  <div
                    key={notification.id}
                    onClick={() => {
                      if (notification.unread) {
                        markAsRead(notification.id);
                      }
                    }}
                    className={notification.unread ? "cursor-pointer" : ""}
                  >
                    <NotificationItem
                      notification={notification}
                      onMarkAsRead={markAsRead}
                    />
                  </div>
                ))
              ) : (
                <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
                  <div className="text-4xl">🔔</div>

                  <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
                    No notifications
                  </h3>

                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                    {notificationList.length === 0
                      ? "You don't have any notifications yet."
                      : "There are no notifications in this category."}
                  </p>
                </div>
              )}
            </div>

            {/* RIGHT SIDE */}
            <div className="space-y-5">
              {/* NOTIFICATION SUMMARY */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Notification Summary
                </h3>

                <div className="mt-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600 dark:text-slate-400">
                      Total
                    </span>

                    <span className="font-semibold text-slate-900 dark:text-white">
                      {notificationList.length}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600 dark:text-slate-400">
                      Unread
                    </span>

                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                      {unreadCount}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600 dark:text-slate-400">
                      Updates
                    </span>

                    <span className="font-semibold text-slate-900 dark:text-white">
                      {getCount("updates")}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600 dark:text-slate-400">
                      Alerts
                    </span>

                    <span className="font-semibold text-slate-900 dark:text-white">
                      {getCount("alerts")}
                    </span>
                  </div>
                </div>
              </div>

              {/* CIVIC CARD */}
              <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-700 to-emerald-950 p-5 text-white shadow-lg">
                <div className="text-3xl">🌿</div>

                <h3 className="mt-4 text-lg font-bold">Stay Connected</h3>

                <p className="mt-2 text-sm leading-6 text-emerald-100">
                  Keep track of your reports and stay connected with your
                  community.
                </p>
              </div>

              {/* PREFERENCES */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Preferences
                </h3>

                <div className="mt-5 space-y-4">
                  <label className="flex cursor-pointer items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                        Report Updates
                      </p>

                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        Get updates about your reports
                      </p>
                    </div>

                    <input
                      type="checkbox"
                      defaultChecked
                      className="h-4 w-4 accent-emerald-600"
                    />
                  </label>

                  <label className="flex cursor-pointer items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                        Community Alerts
                      </p>

                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        Receive important civic alerts
                      </p>
                    </div>

                    <input
                      type="checkbox"
                      defaultChecked
                      className="h-4 w-4 accent-emerald-600"
                    />
                  </label>

                  <label className="flex cursor-pointer items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                        System Updates
                      </p>

                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        Receive system announcements
                      </p>
                    </div>

                    <input
                      type="checkbox"
                      defaultChecked
                      className="h-4 w-4 accent-emerald-600"
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Notifications;
