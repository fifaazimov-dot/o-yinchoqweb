import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Truck,
  Gift,
  Award,
  Blocks,
  Heart,
  Bot,
  Puzzle,
  Car,
  Palette,
  Star,
} from "lucide-react";
import {
  CATEGORIES,
  FALLBACK_TOY_IMAGE,
  formatPrice,
} from "../data/toysData";
import ToyCard from "../components/ToyCard";
import "./Home.css";

const CATEGORY_ICONS = {
  konstruktor: Blocks,
  yumshoq: Heart,
  robototexnika: Bot,
  mantiqiy: Puzzle,
  transport: Car,
  ijodiy: Palette,
};

const ADVANTAGES = [
  {
    icon: ShieldCheck,
    title: "100% Xavfsiz material",
    desc: "Barcha o‘yinchoqlar ekologik toza, hidsiz va xalqaro sifat sertifikatiga ega.",
  },
  {
    icon: Truck,
    title: "2 soatda yetkazish",
    desc: "Toshkent shahri bo‘ylab tezkor kuryerlik, viloyatlarga 1–2 kun ichida.",
  },
  {
    icon: Gift,
    title: "Bepul sovg‘a o‘rami",
    desc: "Tug‘ilgan kun va bayramlar uchun chiroyli qadoqlash va tabriknoma xizmati.",
  },
  {
    icon: Award,
    title: "Yoshga mos tanlov",
    desc: "Bolaning aqliy va jismoniy rivojlanish bosqichiga mos saralangan to‘plamlar.",
  },
];

export default function Home({
  toys,
  onAddToCart,
  onToggleFavorite,
  favorites,
  onQuickView,
}) {
  const navigate = useNavigate();

  const heroToy = toys[2] || toys[0];
  const featuredToys = toys.slice(0, 8);
  const displayCategories = CATEGORIES.filter((cat) => cat.id !== "all");

  const getCategoryCount = (catId) =>
    toys.filter((item) => item.category === catId).length;

  return (
    <div className="home-page">
      {/* 1. HERO SECTION */}
      <section className="hero-section">
        <div className="hero-bg-glow glow-one" />
        <div className="hero-bg-glow glow-two" />

        <div className="container hero-grid">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-pill">
              <Sparkles size={16} />
              <span>Yangi 2026 kolleksiya sotuvda!</span>
            </div>

            <h1 className="hero-title">
              Har bir o‘yinchoqda —{" "}
              <span className="hero-highlight">yangi kashfiyot</span> va quvonch!
            </h1>

            <p className="hero-description">
              Farzandingiz tasavvuri, mantiqiy fikrlashi va ijodkorligini
              rivojlantiruvchi zamonaviy konstruktorlar, aqlli robotlar va
              Montessori o‘yinchoqlari olamiga xush kelibsiz.
            </p>

            <div className="hero-cta-group">
              <Link to="/catalog" className="btn btn-primary hero-main-btn">
                <span>Katalogni ko‘rish</span>
                <ArrowRight size={18} />
              </Link>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate("/catalog?discount=true")}
              >
                Chegirmadagi to‘plamlar
              </button>
            </div>

            <div className="hero-stats">
              <div className="hero-stat-item">
                <strong>1 500+</strong>
                <span>Mamnun ota-onalar</span>
              </div>
              <div className="hero-stat-divider" />
              <div className="hero-stat-item">
                <strong>4.9 ★</strong>
                <span>O‘rtacha mijoz bahosi</span>
              </div>
              <div className="hero-stat-divider" />
              <div className="hero-stat-item">
                <strong>100%</strong>
                <span>Kafolatlangan sifat</span>
              </div>
            </div>
          </motion.div>

          {/* Hero Visual Card */}
          {heroToy && (
            <motion.div
              className="hero-visual"
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div
                className="hero-showcase-card animate-float"
                onClick={() => onQuickView && onQuickView(heroToy)}
              >
                <div className="hero-card-top-badge">
                  <span>Hafta tanlovi</span>
                  {heroToy.discount && <strong>-{heroToy.discount}%</strong>}
                </div>

                <div className="hero-showcase-img">
                  <img
                    src={heroToy.image}
                    alt={heroToy.name}
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_TOY_IMAGE;
                    }}
                  />
                </div>

                <div className="hero-showcase-info">
                  <div className="hero-showcase-meta">
                    <span>{heroToy.categoryLabel}</span>
                    <span className="hero-rating">
                      <Star size={14} fill="currentColor" /> {heroToy.rating}
                    </span>
                  </div>
                  <h3>{heroToy.name}</h3>
                  <div className="hero-showcase-bottom">
                    <span className="hero-showcase-price">
                      {formatPrice(heroToy.price)}
                    </span>
                    <button
                      type="button"
                      className="hero-quick-add"
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(heroToy);
                      }}
                    >
                      Savatga +
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* 2. CATEGORIES SECTION */}
      <section className="home-section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-tag">Bo‘limlar</span>
              <h2 className="section-title">Qiziqish bo‘yicha tanlang</h2>
              <p className="section-subtitle">
                Bolaning yoshi va qiziqishiga mos kategoriyani tanlab, kerakli
                o‘yinchoqni oson toping.
              </p>
            </div>
            <Link to="/catalog" className="btn btn-secondary">
              Barcha bo‘limlar
            </Link>
          </div>

          <div className="categories-grid">
            {displayCategories.map((cat, idx) => {
              const IconComponent = CATEGORY_ICONS[cat.id] || Blocks;
              return (
                <motion.button
                  key={cat.id}
                  type="button"
                  className="category-card"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate(`/catalog?category=${cat.id}`)}
                >
                  <div className="category-icon-box">
                    <IconComponent size={24} />
                  </div>
                  <h3>{cat.label}</h3>
                  <span>{getCategoryCount(cat.id)} xil to‘plam</span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. POPULAR TOYS SECTION */}
      <section className="home-section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-tag">Top mahsulotlar</span>
              <h2 className="section-title">Eng mashhur o‘yinchoqlar</h2>
              <p className="section-subtitle">
                Xaridorlarimiz tomonidan eng ko‘p tanlangan va yuqori baholangan
                modellar.
              </p>
            </div>
            <Link to="/catalog" className="btn btn-primary">
              <span>Hammasini ko‘rish</span>
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="toys-grid">
            {featuredToys.map((toy) => (
              <ToyCard
                key={toy.id}
                toy={toy}
                onAddToCart={onAddToCart}
                onToggleFavorite={onToggleFavorite}
                isFavorite={favorites.includes(toy.id)}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. PROMO BANNER */}
      <section className="home-section">
        <div className="container">
          <motion.div
            className="promo-banner"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4 }}
          >
            <div className="promo-content">
              <span className="promo-badge">Maxsus taklif</span>
              <h2>Tug‘ilgan kun uchun sovg‘a qidiryapsizmi?</h2>
              <p>
                Istalgan 2 ta o‘yinchoq xarid qiling va 3-kichik sovg‘a hamda
                bayramona qadoqlash xizmatini mutlaqo bepul qo‘lga kiriting!
              </p>
              <Link to="/catalog" className="btn promo-btn">
                <span>Sovg‘a tanlash</span>
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="promo-decoration" aria-hidden="true">
              <Gift size={120} strokeWidth={1.4} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. ADVANTAGES SECTION */}
      <section className="home-section">
        <div className="container">
          <div className="advantages-grid">
            {ADVANTAGES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  className="advantage-card"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.3, delay: idx * 0.06 }}
                >
                  <div className="advantage-icon">
                    <Icon size={24} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}