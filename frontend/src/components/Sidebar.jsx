import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Logo from "./Logo";
import { useLanguage } from "../context/LanguageContext.jsx";

function Sidebar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useLanguage();

  // Fetch Dynamic Notification Count
  useEffect(() => {
    const fetchUnreadCount = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setUnreadCount(0);
          return;
        }

        const response = await fetch(
          "http://localhost:5000/api/notifications",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        if (!response.ok) {
          throw new Error("Failed to fetch notifications");
        }

        const data = await response.json();

        if (data.success) {
          setUnreadCount(Number(data.unreadCount) || 0);
        }
      } catch (error) {
        console.error("Notification Count Error:", error);
      }
    };

    fetchUnreadCount();

    const interval = setInterval(fetchUnreadCount, 15000);

    return () => {
      clearInterval(interval);
    };
  }, [location.pathname]);

  const navItems = [
    {
      path: "/dashboard",
      label: t("dashboard"),
      icon: "dashboard",
    },
    {
      path: "/report",
      label: t("reportIssue"),
      icon: "report",
    },
    {
      path: "/reports",
      label: t("myReports"),
      icon: "reports",
    },
    {
      path: "/ai-assistant",
      label: t("aiAssistant"),
      icon: "ai",
    },
    {
      path: "/notifications",
      label: t("notifications"),
      icon: "notification",
      badge: unreadCount,
    },
    {
      path: "/profile",
      label: t("profile"),
      icon: "profile",
    },
    {
      path: "/settings",
      label: t("settings"),
      icon: "settings",
    },
  ];

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    localStorage.removeItem("token");
    setUnreadCount(0);
    navigate("/login", { replace: true });
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(true)}
        className="fixed left-3 top-3 z-[60] flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-700 text-white shadow-lg lg:hidden"
      >
        <svg
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 h-screen w-[250px] shrink-0 transform overflow-y-auto bg-[#064c42] text-white transition-transform duration-300 lg:sticky lg:top-0 lg:translate-x-0 ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex min-h-full flex-col">
          {/* LOGO */}
          <div className="shrink-0 px-3 pt-3">
            <Logo sidebar />
          </div>

          {/* NAVIGATION */}
          <nav className="mt-5 min-h-0 flex-1 overflow-y-auto px-3">
            <div className="space-y-1.5">
              {navItems.map((item) => {
                const active = isActive(item.path);

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`group flex min-h-[48px] items-center gap-3 rounded-xl px-4 transition-all duration-200 ${
                      active
                        ? "bg-emerald-500 text-white shadow-md"
                        : "text-emerald-50 hover:bg-white/10"
                    }`}
                  >
                    <SidebarIcon type={item.icon} />

                    <span className="flex-1 text-[14px] font-medium">
                      {item.label}
                    </span>

                    {item.badge > 0 && (
                      <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1.5 text-[10px] font-bold text-white">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* BOTTOM SECTION */}
          <div className="shrink-0 px-3 pb-4 pt-4">
            {/* Civic Card */}
            <div className="relative mb-4 overflow-hidden rounded-xl bg-gradient-to-br from-emerald-700 to-emerald-950 px-4 pb-3 pt-3">
              <div className="absolute -left-2 -top-4 text-6xl opacity-70">
                🌿
              </div>

              <div className="relative mt-12">
                <p className="text-[12px] leading-4 text-white">
                  {t("yourVoice")}
                </p>

                <p className="text-[12px] leading-4 text-white">
                  {t("ourAction")}
                </p>

                <p className="text-[12px] leading-4 text-emerald-200">
                  {t("betterTomorrow")}
                </p>
              </div>
            </div>

            {/* LOGOUT */}
            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-emerald-50 transition hover:bg-white/10"
            >
              <svg
                className="h-5 w-5 shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3"
                />
              </svg>

              <span className="text-[14px] font-medium">{t("logout")}</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

/* =========================
   SIDEBAR ICONS
========================= */

function SidebarIcon({ type }) {
  const className = "h-5 w-5 shrink-0";

  if (type === "dashboard") {
    return (
      <svg
        className={className}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <rect x="3" y="3" width="7" height="7" rx="1" strokeWidth="1.8" />
        <rect x="14" y="3" width="7" height="7" rx="1" strokeWidth="1.8" />
        <rect x="3" y="14" width="7" height="7" rx="1" strokeWidth="1.8" />
        <rect x="14" y="14" width="7" height="7" rx="1" strokeWidth="1.8" />
      </svg>
    );
  }

  if (type === "report") {
    return (
      <svg
        className={className}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <circle cx="12" cy="12" r="9" strokeWidth="1.8" />
        <path d="M12 8v8M8 12h8" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === "reports") {
    return (
      <svg
        className={className}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M6 3h9l3 3v15H6z" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M14 3v4h4M9 11h6M9 15h6M9 19h4" strokeWidth="1.8" />
      </svg>
    );
  }

  if (type === "ai") {
    return (
      <svg
        className={className}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M19 14l1 2.5 2.5 1-2.5 1L19 21l-1-2.5-2.5-1 2.5-1L19 14z"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (type === "notification") {
    return (
      <svg
        className={className}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (type === "profile") {
    return (
      <svg
        className={className}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <circle cx="12" cy="8" r="4" strokeWidth="1.8" />
        <path
          d="M4 21c0-4 3.5-7 8-7s8 3 8 7"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (type === "settings") {
    return (
      <svg
        className={className}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <circle cx="12" cy="12" r="3" strokeWidth="1.8" />
        <path
          d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6V20h-2.6v-.1a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1-1.8-1.8.1-.1A1.7 1.7 0 0 0 8 15a1.7 1.7 0 0 0-1.6-1H6v-2.6h.1A1.7 1.7 0 0 0 8 10a1.7 1.7 0 0 0-.3-1.9l-.1-.1 1.8-1.8.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.6V5H15v.1a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1 1.8 1.8-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.1V14h-.1a1.7 1.7 0 0 0-1.6 1z"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return null;
}

export default Sidebar;
