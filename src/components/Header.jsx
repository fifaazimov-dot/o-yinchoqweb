import React, { useState, useEffect } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Gamepad2,
  Search,
  ShoppingBag,
  Heart,
  Sun,
  Moon,
  Menu,
  X,
} from "lucide-react";
import "./Header.css";

const NAV_ITEMS = [
  { path: "/", label: "Bosh sahifa" },
  { path: "/catalog", label: "Katalog" },
  { path: "/cart", label: "Savatcha" },
];

export default function Header({
  theme,
  toggleTheme,
  cartCount,
  favoritesCount,
  searchQuery,
  setSearchQuery,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 14);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    if (value.trim() && location.pathname !== "/catalog") {
      navigate("/catalog");
    }
  };

  const handleClearSearch = () => {
    setSearchQuery("");
  };

  return (
    <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
      <div className="container header-inner">
        {/* Brand Logo */}
        <Link to="/" className="brand-logo" aria-label="Toys bosh sahifa">
          <motion.div
            className="brand-icon-wrap"
            whileHover={{ rotate: [0, -10, 10, 0], scale: 1.08 }}
            transition={{ duration: 0.45 }}
          >
            <Gamepad2 size={24} strokeWidth={2.4} />
          </motion.div>
          <div className="brand-text">
            <span className="brand-name">Toys</span>
            <span className="brand-tagline">Kids Store</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="desktop-nav" aria-label="Asosiy menyu">
          {NAV_ITEMS.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={`nav-link ${isActive ? "active" : ""}`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.div
                    className="nav-active-pill"
                    layoutId="header-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Search Input */}
        <div className="header-search">
          <Search size={17} className="search-icon" />
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="O‘yinchoq izlash..."
            aria-label="O‘yinchoq qidirish"
          />
          {searchQuery && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={handleClearSearch}
              aria-label="Qidiruvni tozalash"
            >
              <X size={15} />
            </button>
          )}
        </div>

        {/* Right Action Controls */}
        <div className="header-actions">
          <motion.button
            type="button"
            className="icon-action-btn"
            whileTap={{ scale: 0.9 }}
            onClick={() => navigate("/catalog")}
            title="Sevimli o‘yinchoqlar"
            aria-label="Sevimli o‘yinchoqlar"
          >
            <Heart
              size={20}
              fill={favoritesCount > 0 ? "var(--accent-rose)" : "none"}
              color={
                favoritesCount > 0 ? "var(--accent-rose)" : "currentColor"
              }
            />
            <AnimatePresence>
              {favoritesCount > 0 && (
                <motion.span
                  key={favoritesCount}
                  className="action-badge rose"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  transition={{ type: "spring", stiffness: 450, damping: 22 }}
                >
                  {favoritesCount}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          <motion.button
            type="button"
            className="icon-action-btn"
            whileTap={{ scale: 0.9, rotate: 20 }}
            onClick={toggleTheme}
            title={theme === "light" ? "Tungi rejim" : "Kunduzgi rejim"}
            aria-label="Mavzuni almashtirish"
          >
            {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
          </motion.button>

          <Link
            to="/cart"
            className="cart-action-btn"
            aria-label="Savatchaga o‘tish"
          >
            <ShoppingBag size={20} />
            <span className="cart-btn-label">Savatcha</span>
            <AnimatePresence mode="popLayout">
              <motion.span
                key={cartCount}
                className="cart-count-pill"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 420, damping: 20 }}
              >
                {cartCount}
              </motion.span>
            </AnimatePresence>
          </Link>

          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Mobil menyuni ochish"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="container mobile-drawer-inner">
              <div className="mobile-search">
                <Search size={17} className="search-icon" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  placeholder="O‘yinchoq izlash..."
                />
              </div>

              <div className="mobile-nav-list">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `mobile-nav-link ${isActive ? "active" : ""}`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}