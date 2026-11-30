import React, { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  SlidersHorizontal,
  Sparkles,
  Heart,
  Percent,
  RotateCcw,
  PackageSearch,
  X,
} from "lucide-react";
import { CATEGORIES, AGE_GROUPS } from "../data/toysData";
import ToyCard from "../components/ToyCard";
import "./Catalog.css";

export default function Catalog({
  toys,
  onAddToCart,
  onToggleFavorite,
  favorites,
  onQuickView,
  searchQuery,
  setSearchQuery,
}) {
  const [searchParams, setSearchParams] = useSearchParams();

  const [selectedCategory, setSelectedCategory] = useState(
    () => searchParams.get("category") || "all"
  );
  const [selectedAge, setSelectedAge] = useState("all");
  const [onlyDiscount, setOnlyDiscount] = useState(
    () => searchParams.get("discount") === "true"
  );
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [sortBy, setSortBy] = useState("popular");

  // Sync state when URL query params change (e.g. navigating from Home)
  useEffect(() => {
    const paramCat = searchParams.get("category");
    const paramDiscount = searchParams.get("discount");

    if (paramCat) {
      setSelectedCategory(paramCat);
    }
    if (paramDiscount === "true") {
      setOnlyDiscount(true);
    }
  }, [searchParams]);

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
    const nextParams = new URLSearchParams(searchParams);
    if (categoryId === "all") {
      nextParams.delete("category");
    } else {
      nextParams.set("category", categoryId);
    }
    setSearchParams(nextParams, { replace: true });
  };

  const handleDiscountToggle = () => {
    setOnlyDiscount((prev) => {
      const nextVal = !prev;
      const nextParams = new URLSearchParams(searchParams);
      if (nextVal) {
        nextParams.set("discount", "true");
      } else {
        nextParams.delete("discount");
      }
      setSearchParams(nextParams, { replace: true });
      return nextVal;
    });
  };

  const handleResetFilters = () => {
    setSelectedCategory("all");
    setSelectedAge("all");
    setOnlyDiscount(false);
    setOnlyFavorites(false);
    setSortBy("popular");
    setSearchQuery("");
    setSearchParams({}, { replace: true });
  };

  const hasActiveFilters =
    selectedCategory !== "all" ||
    selectedAge !== "all" ||
    onlyDiscount ||
    onlyFavorites ||
    searchQuery.trim() !== "";

  const filteredToys = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const result = toys.filter((toy) => {
      if (selectedCategory !== "all" && toy.category !== selectedCategory) {
        return false;
      }
      if (selectedAge !== "all" && toy.ageGroup !== selectedAge) {
        return false;
      }
      if (onlyDiscount && !toy.discount) {
        return false;
      }
      if (onlyFavorites && !favorites.includes(toy.id)) {
        return false;
      }
      if (query) {
        const matchesName = toy.name.toLowerCase().includes(query);
        const matchesCategory = toy.categoryLabel.toLowerCase().includes(query);
        const matchesBrand = toy.brand.toLowerCase().includes(query);
        const matchesDesc = toy.description.toLowerCase().includes(query);
        if (!matchesName && !matchesCategory && !matchesBrand && !matchesDesc) {
          return false;
        }
      }
      return true;
    });

    const sorted = [...result];
    switch (sortBy) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      case "discount":
        sorted.sort((a, b) => (b.discount || 0) - (a.discount || 0));
        break;
      default:
        break;
    }

    return sorted;
  }, [
    toys,
    selectedCategory,
    selectedAge,
    onlyDiscount,
    onlyFavorites,
    favorites,
    searchQuery,
    sortBy,
  ]);

  return (
    <div className="catalog-page">
      <div className="container">
        {/* Top Banner */}
        <motion.div
          className="catalog-header-card"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div className="catalog-header-text">
            <span className="section-tag">
              <Sparkles size={15} />
              Toys Katalogi
            </span>
            <h1 className="catalog-title">Barcha o‘yinchoqlar to‘plami</h1>
            <p className="catalog-subtitle">
              Farzandingiz yoshi va qiziqishiga mos sifatli o‘yinchoqlarni
              filtrlar orqali osongina toping.
            </p>
          </div>

          <div className="catalog-search-box">
            <Search size={18} className="catalog-search-icon" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Nomi, brendi yoki turi bo‘yicha izlang..."
              aria-label="Katalogdan qidirish"
            />
            {searchQuery && (
              <button
                type="button"
                className="catalog-clear-input"
                onClick={() => setSearchQuery("")}
                aria-label="Tozalash"
              >
                <X size={15} />
              </button>
            )}
          </div>
        </motion.div>

        {/* Category Tabs */}
        <div className="catalog-categories-bar" role="tablist">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`cat-tab-btn ${active ? "active" : ""}`}
                onClick={() => handleCategoryChange(cat.id)}
              >
                <span>{cat.label}</span>
                {active && (
                  <motion.div
                    className="cat-tab-pill"
                    layoutId="catalog-cat-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Advanced Filter & Sort Controls */}
        <div className="catalog-controls-bar">
          {/* Age Group Pills */}
          <div className="age-filter-group">
            <span className="control-label">
              <SlidersHorizontal size={15} />
              Yosh:
            </span>
            <div className="age-pills-list">
              {AGE_GROUPS.map((age) => (
                <button
                  key={age.id}
                  type="button"
                  className={`age-pill-btn ${
                    selectedAge === age.id ? "active" : ""
                  }`}
                  onClick={() => setSelectedAge(age.id)}
                >
                  {age.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right Toggles & Sort */}
          <div className="catalog-right-controls">
            <button
              type="button"
              className={`toggle-chip-btn ${onlyDiscount ? "active-discount" : ""}`}
              onClick={handleDiscountToggle}
            >
              <Percent size={15} />
              <span>Chegirmalar</span>
            </button>

            <button
              type="button"
              className={`toggle-chip-btn ${onlyFavorites ? "active-fav" : ""}`}
              onClick={() => setOnlyFavorites((prev) => !prev)}
            >
              <Heart
                size={15}
                fill={onlyFavorites ? "currentColor" : "none"}
              />
              <span>Sevimlilar ({favorites.length})</span>
            </button>

            <select
              className="catalog-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Saralash turi"
            >
              <option value="popular">Saralash: Ommabop</option>
              <option value="price-asc">Narx: Arzonidan qimmatiga</option>
              <option value="price-desc">Narx: Qimmatidan arzoniga</option>
              <option value="rating">Yuqori reytingli</option>
              <option value="discount">Katta chegirmalar</option>
            </select>
          </div>
        </div>

        {/* Results Count & Active Reset */}
        <div className="catalog-status-row">
          <p className="results-counter">
            Jami <strong>{filteredToys.length}</strong> ta o‘yinchoq topildi
          </p>

          {hasActiveFilters && (
            <button
              type="button"
              className="reset-filters-btn"
              onClick={handleResetFilters}
            >
              <RotateCcw size={15} />
              <span>Filtrlarni tozalash</span>
            </button>
          )}
        </div>

        {/* Toys Grid or Empty State */}
        <AnimatePresence mode="wait">
          {filteredToys.length > 0 ? (
            <motion.div
              key={`${selectedCategory}-${selectedAge}-${onlyDiscount}-${onlyFavorites}-${sortBy}-${searchQuery}`}
              className="toys-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
            >
              {filteredToys.map((toy) => (
                <ToyCard
                  key={toy.id}
                  toy={toy}
                  onAddToCart={onAddToCart}
                  onToggleFavorite={onToggleFavorite}
                  isFavorite={favorites.includes(toy.id)}
                  onQuickView={onQuickView}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty-state"
              className="catalog-empty-state"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <div className="empty-icon-circle">
                <PackageSearch size={42} />
              </div>
              <h3>Hech qanday o‘yinchoq topilmadi</h3>
              <p>
                Tanlangan filtrlar yoki qidiruv so‘rovi bo‘yicha mos mahsulot
                chiqmadi. Filtrlarni tozalab qayta urinib ko‘ring.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleResetFilters}
              >
                <RotateCcw size={17} />
                <span>Barcha o‘yinchoqlarni ko‘rsatish</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}