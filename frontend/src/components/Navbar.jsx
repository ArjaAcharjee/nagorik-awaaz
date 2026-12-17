import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import Logo from "./Logo";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const closeMenu = () => {
    setMenuOpen(false);
  };

  // Scroll to a section on the Home page
  const goToSection = (sectionId) => {
    closeMenu();

    // If we are on another page, go to Home first
    if (location.pathname !== "/") {
      window.location.href = `/#${sectionId}`;
      return;
    }

    // Already on Home page
    const section = document.getElementById(sectionId);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    } else {
      // Fallback
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  const navButtonClass =
    "font-medium text-slate-700 transition-colors duration-200 hover:text-emerald-600 dark:text-slate-200 dark:hover:text-emerald-400";

  const mobileButtonClass =
    "rounded-lg px-3 py-3 text-left font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-emerald-600 dark:text-slate-200 dark:hover:bg-slate-900 dark:hover:text-emerald-400";

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95">

      {/* ================= NAVBAR ================= */}
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* ================= LOGO ================= */}
        <Link
          to="/"
          onClick={closeMenu}
          className="shrink-0"
          aria-label="Nagorik Awaaz Home"
        >
          <Logo />
        </Link>

        {/* ================= DESKTOP NAVIGATION ================= */}
        <nav className="hidden items-center gap-7 md:flex">

          {/* Home */}
          <button
            type="button"
            onClick={() => goToSection("home")}
            className={navButtonClass}
          >
            Home
          </button>

          {/* About */}
          <button
            type="button"
            onClick={() => goToSection("about")}
            className={navButtonClass}
          >
            About
          </button>

          {/* How It Works */}
          <button
            type="button"
            onClick={() => goToSection("how-it-works")}
            className={navButtonClass}
          >
            How It Works
          </button>

          {/* Contact */}
          <button
            type="button"
            onClick={() => goToSection("contact")}
            className={navButtonClass}
          >
            Contact
          </button>

          {/* Theme Toggle */}
          <ThemeToggle />

          {/* Login */}
          <Link
            to="/login"
            className="rounded-xl border border-slate-300 px-5 py-2.5 font-medium text-slate-800 transition-all hover:bg-slate-100 dark:border-slate-700 dark:text-white dark:hover:bg-slate-800"
          >
            Login
          </Link>

          {/* Sign Up */}
          <Link
            to="/register"
            className="rounded-xl bg-emerald-600 px-5 py-2.5 font-medium text-white shadow-sm transition-all hover:bg-emerald-700 hover:shadow-md"
          >
            Sign Up
          </Link>
        </nav>

        {/* ================= MOBILE CONTROLS ================= */}
        <div className="flex items-center gap-2 md:hidden">

          {/* Theme */}
          <ThemeToggle />

          {/* Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={
              menuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-xl text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* ================= MOBILE MENU ================= */}
      {menuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-5 dark:border-slate-800 dark:bg-slate-950 md:hidden">

          <nav className="mx-auto flex max-w-7xl flex-col gap-2">

            {/* Home */}
            <button
              type="button"
              onClick={() => goToSection("home")}
              className={mobileButtonClass}
            >
              Home
            </button>

            {/* About */}
            <button
              type="button"
              onClick={() => goToSection("about")}
              className={mobileButtonClass}
            >
              About
            </button>

            {/* How It Works */}
            <button
              type="button"
              onClick={() => goToSection("how-it-works")}
              className={mobileButtonClass}
            >
              How It Works
            </button>

            {/* Contact */}
            <button
              type="button"
              onClick={() => goToSection("contact")}
              className={mobileButtonClass}
            >
              Contact
            </button>

            {/* Divider */}
            <div className="my-2 border-t border-slate-200 dark:border-slate-800" />

            {/* Login */}
            <Link
              to="/login"
              onClick={closeMenu}
              className="rounded-xl border border-slate-300 px-4 py-3 text-center font-medium text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-white dark:hover:bg-slate-800"
            >
              Login
            </Link>

            {/* Sign Up */}
            <Link
              to="/register"
              onClick={closeMenu}
              className="rounded-xl bg-emerald-600 px-4 py-3 text-center font-medium text-white shadow-sm transition-colors hover:bg-emerald-700"
            >
              Sign Up
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Navbar;