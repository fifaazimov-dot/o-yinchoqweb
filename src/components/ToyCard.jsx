import React, { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Eye, ShoppingBag, Star, Check } from "lucide-react";
import { FALLBACK_TOY_IMAGE, formatPrice } from "../data/toysData";
import "./ToyCard.css";

export default function ToyCard({
  toy,
  onAddToCart,
  onToggleFavorite,
  isFavorite = false,
  onQuickView,
}) {
  const [justAdded, setJustAdded] = useState(false);

  const handleAddClick = (e) => {
    e.stopPropagation();
    onAddToCart(toy);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1100);
  };

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    onToggleFavorite(toy);
  };

  const handleQuickViewClick = (e) => {
    e.stopPropagation();
    if (onQuickView) {
      onQuickView(toy);
    }
  };

  const getBadgeClass = (badge) => {
    if (!badge) return "";
    const lower = badge.toLowerCase();
    if (lower.includes("xit")) return "badge-hot";
    if (lower.includes("yangi")) return "badge-new";
    if (lower.includes("ekologik")) return "badge-eco";
    return "badge-sale";
  };

  return (
    <motion.article
      className="toy-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      onClick={handleQuickViewClick}
    >
      {/* Image & Top Overlays */}
      <div className="toy-card-media">
        <img
          src={toy.image}
          alt={toy.name}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = FALLBACK_TOY_IMAGE;
          }}
        />

        {/* Badges */}
        <div className="toy-card-badges">
          {toy.badge && (
            <span className={`toy-badge ${getBadgeClass(toy.badge)}`}>
              {toy.badge}
            </span>
          )}
          {toy.discount && (
            <span className="toy-badge badge-discount">-{toy.discount}%</span>
          )}
        </div>

        {/* Floating Quick Buttons */}
        <div className="toy-card-quick-actions">
          <motion.button
            type="button"
            className={`card-circle-btn ${isFavorite ? "is-favorite" : ""}`}
            whileTap={{ scale: 0.85 }}
            onClick={handleFavoriteClick}
            aria-label="Sevimlilarga qo‘shish"
            title="Sevimlilar"
          >
            <Heart
              size={18}
              fill={isFavorite ? "currentColor" : "none"}
            />
          </motion.button>

          <motion.button
            type="button"
            className="card-circle-btn"
            whileTap={{ scale: 0.85 }}
            onClick={handleQuickViewClick}
            aria-label="Batafsil ko‘rish"
            title="Tezkor ko‘rish"
          >
            <Eye size={18} />
          </motion.button>
        </div>
      </div>

      {/* Card Content */}
      <div className="toy-card-body">
        <div className="toy-card-meta">
          <span className="toy-category-tag">{toy.categoryLabel}</span>
          <span className="toy-age-tag">{toy.ageGroup} yosh</span>
        </div>

        <h3 className="toy-card-title" title={toy.name}>
          {toy.name}
        </h3>

        <div className="toy-card-rating">
          <Star size={15} fill="var(--accent-amber)" color="var(--accent-amber)" />
          <span className="rating-score">{toy.rating}</span>
          <span className="rating-count">({toy.reviewsCount} sharh)</span>
        </div>

        <div className="toy-card-footer">
          <div className="toy-price-group">
            <span className="toy-current-price">{formatPrice(toy.price)}</span>
            {toy.oldPrice && (
              <span className="toy-old-price">{formatPrice(toy.oldPrice)}</span>
            )}
          </div>

          <motion.button
            type="button"
            className={`toy-add-btn ${justAdded ? "added" : ""}`}
            whileTap={{ scale: 0.92 }}
            onClick={handleAddClick}
            aria-label="Savatchaga qo‘shish"
          >
            {justAdded ? (
              <>
                <Check size={17} strokeWidth={2.6} />
                <span>Qo‘shildi</span>
              </>
            ) : (
              <>
                <ShoppingBag size={17} />
                <span>Savatga</span>
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}