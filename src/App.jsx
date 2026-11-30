import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X, Heart, ShoppingBag, CheckCircle2, Star } from "lucide-react";

import {
  TOYS_DATA,
  FALLBACK_TOY_IMAGE,
  formatPrice,
} from "./data/toysData";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import Cart from "./pages/Cart";

import "./App.css";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return null;
}

function AnimatedRoutes({
  toys,
  cart,
  favorites,
  searchQuery,
  setSearchQuery,
  onAddToCart,
  onUpdateQuantity,
  onRemoveFromCart,
  onClearCart,
  onToggleFavorite,
  onQuickView,
  showToast,
}) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.28 }}
            >
              <Home
                toys={toys}
                onAddToCart={onAddToCart}
                onToggleFavorite={onToggleFavorite}
                favorites={favorites}
                onQuickView={onQuickView}
              />
            </motion.div>
          }
        />
        <Route
          path="/catalog"
          element={
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.28 }}
            >
              <Catalog
                toys={toys}
                onAddToCart={onAddToCart}
                onToggleFavorite={onToggleFavorite}
                favorites={favorites}
                onQuickView={onQuickView}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
              />
            </motion.div>
          }
        />
        <Route
          path="/cart"
          element={
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.28 }}
            >
              <Cart
                cart={cart}
                onUpdateQuantity={onUpdateQuantity}
                onRemoveFromCart={onRemoveFromCart}
                onClearCart={onClearCart}
                showToast={showToast}
              />
            </motion.div>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("toys_theme") || "light";
  });

  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem("toys_cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem("toys_favorites");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedToy, setSelectedToy] = useState(null);
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("toys_theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("toys_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("toys_favorites", JSON.stringify(favorites));
  }, [favorites]);

  const showToast = (message) => {
    setToastMessage(message);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(""), 2800);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const handleAddToCart = (toy) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === toy.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === toy.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...toy, quantity: 1 }];
    });
    showToast(`«${toy.name}» savatchaga qo‘shildi!`);
  };

  const handleUpdateQuantity = (id, delta) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
    showToast("Mahsulot savatchadan olib tashlandi");
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleToggleFavorite = (toy) => {
    setFavorites((prev) => {
      const exists = prev.includes(toy.id);
      if (exists) {
        showToast("Sevimlilardan olib tashlandi");
        return prev.filter((itemId) => itemId !== toy.id);
      } else {
        showToast(`«${toy.name}» sevimlilarga qo‘shildi!`);
        return [...prev, toy.id];
      }
    });
  };

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Router>
      <ScrollToTop />
      <div className="app-shell">
        <Header
          theme={theme}
          toggleTheme={toggleTheme}
          cartCount={totalCartItems}
          favoritesCount={favorites.length}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />

        <main className="main-content">
          <AnimatedRoutes
            toys={TOYS_DATA}
            cart={cart}
            favorites={favorites}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            onAddToCart={handleAddToCart}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveFromCart={handleRemoveFromCart}
            onClearCart={handleClearCart}
            onToggleFavorite={handleToggleFavorite}
            onQuickView={setSelectedToy}
            showToast={showToast}
          />
        </main>

        <Footer />

        {/* Quick View Modal */}
        <AnimatePresence>
          {selectedToy && (
            <motion.div
              className="modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedToy(null)}
            >
              <motion.div
                className="modal-card"
                initial={{ opacity: 0, scale: 0.9, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: 16 }}
                transition={{ type: "spring", stiffness: 320, damping: 26 }}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  className="modal-close-btn"
                  onClick={() => setSelectedToy(null)}
                  aria-label="Yopish"
                >
                  <X size={20} />
                </button>

                <div className="modal-image-box">
                  <img
                    src={selectedToy.image}
                    alt={selectedToy.name}
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_TOY_IMAGE;
                    }}
                  />
                </div>

                <div className="modal-info">
                  <div className="modal-meta-row">
                    <span className="modal-chip">
                      {selectedToy.categoryLabel}
                    </span>
                    <span className="modal-chip">
                      Yosh: {selectedToy.ageGroup}
                    </span>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "4px",
                        fontSize: "0.85rem",
                        fontWeight: 700,
                        color: "var(--accent-amber)",
                      }}
                    >
                      <Star size={16} fill="currentColor" />
                      {selectedToy.rating} ({selectedToy.reviewsCount})
                    </span>
                  </div>

                  <h2 className="modal-title">{selectedToy.name}</h2>
                  <p className="modal-desc">{selectedToy.description}</p>

                  <div className="modal-specs">
                    <div>
                      <span>Brend</span>
                      <strong>{selectedToy.brand}</strong>
                    </div>
                    <div>
                      <span>Material</span>
                      <strong>{selectedToy.material}</strong>
                    </div>
                  </div>

                  <ul className="modal-features">
                    {selectedToy.features.map((feat, idx) => (
                      <li key={idx}>
                        <CheckCircle2
                          size={16}
                          color="var(--accent-emerald)"
                          style={{ flexShrink: 0 }}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="modal-price-row">
                    <span className="modal-price">
                      {formatPrice(selectedToy.price)}
                    </span>
                    {selectedToy.oldPrice && (
                      <span className="modal-old-price">
                        {formatPrice(selectedToy.oldPrice)}
                      </span>
                    )}
                  </div>

                  <div className="modal-actions">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => {
                        handleAddToCart(selectedToy);
                        setSelectedToy(null);
                      }}
                    >
                      <ShoppingBag size={18} />
                      Savatchaga qo‘shish
                    </button>

                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => handleToggleFavorite(selectedToy)}
                      aria-label="Sevimlilarga qo‘shish"
                    >
                      <Heart
                        size={18}
                        fill={
                          favorites.includes(selectedToy.id)
                            ? "var(--accent-rose)"
                            : "none"
                        }
                        color={
                          favorites.includes(selectedToy.id)
                            ? "var(--accent-rose)"
                            : "currentColor"
                        }
                      />
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Toast Notification */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              className="toast-banner"
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.25 }}
            >
              <span className="toast-dot" />
              <span>{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Router>
  );
}