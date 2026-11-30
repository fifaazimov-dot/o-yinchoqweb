import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Gamepad2,
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  ArrowUp,
  Check,
  ShieldCheck,
  Truck,
} from "lucide-react";
import "./Footer.css";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 3500);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        {/* Top Trust Strip */}
        <div className="footer-trust-bar">
          <div className="trust-item">
            <div className="trust-icon">
              <ShieldCheck size={22} />
            </div>
            <div>
              <strong>100% Sertifikatlangan</strong>
              <span>Bolalar salomatligi uchun xavfsiz</span>
            </div>
          </div>

          <div className="trust-item">
            <div className="trust-icon">
              <Truck size={22} />
            </div>
            <div>
              <strong>Tezkor yetkazib berish</strong>
              <span>Toshkent bo‘ylab 2 soat ichida</span>
            </div>
          </div>

          <motion.button
            type="button"
            className="scroll-top-btn"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.94 }}
            onClick={scrollToTop}
            aria-label="Tepaga qaytish"
          >
            <span>Tepaga</span>
            <ArrowUp size={17} />
          </motion.button>
        </div>

        {/* Main Footer Columns */}
        <div className="footer-grid">
          {/* Column 1: Brand */}
          <div className="footer-brand-col">
            <Link to="/" className="footer-logo">
              <div className="footer-logo-icon">
                <Gamepad2 size={24} strokeWidth={2.4} />
              </div>
              <div>
                <span className="footer-logo-name">Toys</span>
                <span className="footer-logo-sub">Kids Store</span>
              </div>
            </Link>

            <p className="footer-about-text">
              Har bir bola uchun baxtli bolalik va aqlli rivojlanish! Bizning
              do‘kondan eng sifatli konstruktorlar, Montessori to‘plamlari va
              interaktiv o‘yinchoqlarni topasiz.
            </p>

            <div className="footer-socials">
              <a
                href="https://t.me"
                target="_blank"
                rel="noreferrer"
                className="social-link"
                aria-label="Telegram"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21.5 2.5L2.5 10.5L9.5 13.5L18.5 6.5L11.5 15.5L17.5 20.5L21.5 2.5Z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="social-link"
                aria-label="Instagram"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="social-link"
                aria-label="YouTube"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-links-col">
            <h4>Sahifalar</h4>
            <ul>
              <li>
                <Link to="/">Bosh sahifa</Link>
              </li>
              <li>
                <Link to="/catalog">Barcha o‘yinchoqlar</Link>
              </li>
              <li>
                <Link to="/cart">Savatcha va buyurtma</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="footer-contact-col">
            <h4>Bog‘lanish</h4>
            <ul>
              <li>
                <MapPin size={17} />
                <span>Toshkent sh., Amir Temur shoh ko‘chasi, 45-uy</span>
              </li>
              <li>
                <Phone size={17} />
                <a href="tel:+998901234567">+998 (90) 123-45-67</a>
              </li>
              <li>
                <Mail size={17} />
                <a href="mailto:info@toys.uz">info@toys.uz</a>
              </li>
              <li>
                <Clock size={17} />
                <span>Har kuni: 09:00 – 22:00</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="footer-newsletter-col">
            <h4>Chegirmalardan xabardor bo‘ling</h4>
            <p>
              Yangi kelgan o‘yinchoqlar va maxsus aksiyalar haqida birinchilardan
              bo‘lib biling.
            </p>
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="Email manzilingiz..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" aria-label="Obuna bo‘lish">
                {subscribed ? <Check size={18} /> : <Send size={18} />}
              </button>
            </form>
            {subscribed && (
              <span className="newsletter-success">
                Rahmat! Siz muvaffaqiyatli obuna bo‘ldingiz.
              </span>
            )}
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Toys Store. Barcha huquqlar himoyalangan.</p>
          <p className="footer-made-by">Bolalar quvonchi uchun mehr bilan yaratildi</p>
        </div>
      </div>
    </footer>
  );
}