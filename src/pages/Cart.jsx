import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowLeft,
  Send,
  CheckCircle2,
  MapPin,
  Phone,
  User,
  Gift,
  Truck,
  Store,
  AlertCircle,
  Sparkles,
} from "lucide-react";
import { FALLBACK_TOY_IMAGE, formatPrice } from "../data/toysData";
import "./Cart.css";

const TELEGRAM_BOT_TOKEN = "8746272362:AAGuDaAxP0xZXv53B3RzP1JXr3OcsJv0BJU";
const TELEGRAM_CHAT_ID = "7881483007";
const FREE_DELIVERY_THRESHOLD = 500000;
const DELIVERY_COST = 25000;

const escapeHtml = (str) =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

export default function Cart({
  cart,
  onUpdateQuantity,
  onRemoveFromCart,
  onClearCart,
  showToast,
}) {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("+998 ");
  const [deliveryType, setDeliveryType] = useState("delivery");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const [giftWrap, setGiftWrap] = useState(true);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [completedOrder, setCompletedOrder] = useState(null);

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const deliveryFee =
    deliveryType === "pickup" || subtotal >= FREE_DELIVERY_THRESHOLD
      ? 0
      : DELIVERY_COST;

  const grandTotal = subtotal + deliveryFee;

  const remainingForFreeDelivery = Math.max(
    0,
    FREE_DELIVERY_THRESHOLD - subtotal
  );

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!customerName.trim()) {
      setErrorMsg("Iltimos, ismingizni kiriting.");
      return;
    }

    const digitsOnly = customerPhone.replace(/\D/g, "");
    if (digitsOnly.length < 9) {
      setErrorMsg("Iltimos, to‘g‘ri telefon raqamini kiriting.");
      return;
    }

    if (deliveryType === "delivery" && !address.trim()) {
      setErrorMsg("Iltimos, yetkazib berish manzilini kiriting.");
      return;
    }

    setIsSubmitting(true);

    const orderNumber = `TOYS-${Math.floor(100000 + Math.random() * 900000)}`;

    const itemsLines = cart
      .map(
        (item, index) =>
          `${index + 1}. <b>${escapeHtml(item.name)}</b>\n   └ ${item.quantity} dona × ${formatPrice(item.price)} = <b>${formatPrice(item.price * item.quantity)}</b>`
      )
      .join("\n");

    const messageText = [
      `🧸 <b>YANGI BUYURTMA — TOYS DO‘KONI</b>`,
      `🆔 Buyurtma raqami: <code>${orderNumber}</code>`,
      ``,
      `👤 <b>Mijoz:</b> ${escapeHtml(customerName.trim())}`,
      `📞 <b>Telefon:</b> ${escapeHtml(customerPhone.trim())}`,
      `🚚 <b>Usul:</b> ${
        deliveryType === "delivery"
          ? "Kuryer orqali yetkazish"
          : "Do‘kondan olib ketish"
      }`,
      deliveryType === "delivery"
        ? `📍 <b>Manzil:</b> ${escapeHtml(address.trim())}`
        : null,
      `🎁 <b>Sovg‘a o‘rami:</b> ${giftWrap ? "Ha (Bepul)" : "Kerak emas"}`,
      note.trim() ? `📝 <b>Izoh:</b> ${escapeHtml(note.trim())}` : null,
      ``,
      `🛒 <b>Buyurtma tarkibi (${totalCount} ta):</b>`,
      itemsLines,
      ``,
      `💵 Mahsulotlar: ${formatPrice(subtotal)}`,
      `🛵 Yetkazib berish: ${
        deliveryFee === 0 ? "Bepul" : formatPrice(deliveryFee)
      }`,
      `💰 <b>JAMI TO‘LOV: ${formatPrice(grandTotal)}</b>`,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      const response = await fetch(
        `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: TELEGRAM_CHAT_ID,
            text: messageText,
            parse_mode: "HTML",
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.ok) {
        throw new Error(data.description || "Telegram API xatoligi");
      }

      setCompletedOrder({
        orderNumber,
        customerName: customerName.trim(),
        grandTotal,
        totalCount,
      });

      onClearCart();
      if (showToast) {
        showToast("Buyurtmangiz muvaffaqiyatli yuborildi!");
      }
    } catch (err) {
      setErrorMsg(
        "Buyurtmani yuborishda internet xatoligi yuz berdi. Qayta urinib ko‘ring."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Order Success View
  if (completedOrder) {
    return (
      <div className="cart-page">
        <div className="container">
          <motion.div
            className="order-success-card"
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
          >
            <div className="success-check-circle">
              <CheckCircle2 size={48} />
            </div>

            <span className="section-tag">
              <Sparkles size={14} />
              Buyurtma qabul qilindi
            </span>

            <h1>Rahmat, {completedOrder.customerName}!</h1>
            <p className="success-subtitle">
              Sizning buyurtmangiz muvaffaqiyatli rasmiylashtirildi va
              operatorlarimizga yuborildi. Tez orada siz bilan bog‘lanamiz.
            </p>

            <div className="success-receipt-box">
              <div>
                <span>Buyurtma raqami</span>
                <strong>{completedOrder.orderNumber}</strong>
              </div>
              <div>
                <span>O‘yinchoqlar soni</span>
                <strong>{completedOrder.totalCount} ta</strong>
              </div>
              <div>
                <span>Umumiy summa</span>
                <strong className="success-price">
                  {formatPrice(completedOrder.grandTotal)}
                </strong>
              </div>
            </div>

            <div className="success-actions">
              <Link to="/catalog" className="btn btn-primary">
                <span>Yana o‘yinchoq tanlash</span>
              </Link>
              <Link to="/" className="btn btn-secondary">
                <span>Bosh sahifaga qaytish</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  // Empty Cart View
  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <motion.div
            className="empty-cart-card"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="empty-cart-icon">
              <ShoppingBag size={44} />
            </div>
            <h2>Savatchangiz hozircha bo‘sh</h2>
            <p>
              Katalogimizdagi qiziqarli konstruktorlar, robotlar va yumshoq
              o‘yinchoqlar orasidan farzandingizga yoqadiganini tanlang!
            </p>
            <Link to="/catalog" className="btn btn-primary">
              <span>Katalogga o‘tish</span>
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        {/* Header */}
        <div className="cart-page-header">
          <div>
            <Link to="/catalog" className="back-catalog-link">
              <ArrowLeft size={16} />
              <span>Katalogga qaytish</span>
            </Link>
            <h1 className="cart-main-title">
              Savatcha <span>({totalCount} ta mahsulot)</span>
            </h1>
          </div>

          <button
            type="button"
            className="clear-cart-btn"
            onClick={onClearCart}
          >
            <Trash2 size={16} />
            <span>Savatchani tozalash</span>
          </button>
        </div>

        {/* Free Delivery Progress Bar */}
        {deliveryType === "delivery" && (
          <div className="delivery-progress-card">
            <div className="delivery-progress-text">
              <Truck size={19} />
              {remainingForFreeDelivery > 0 ? (
                <span>
                  Bepul yetkazib berish uchun yana{" "}
                  <strong>{formatPrice(remainingForFreeDelivery)}</strong> lik
                  xarid qiling!
                </span>
              ) : (
                <span className="free-unlocked">
                  Tabriklaymiz! Siz uchun yetkazib berish{" "}
                  <strong>mutlaqo bepul</strong>!
                </span>
              )}
            </div>
            <div className="delivery-bar-track">
              <div
                className="delivery-bar-fill"
                style={{
                  width: `${Math.min(
                    100,
                    (subtotal / FREE_DELIVERY_THRESHOLD) * 100
                  )}%`,
                }}
              />
            </div>
          </div>
        )}

        {/* Main 2-Column Layout */}
        <div className="cart-layout-grid">
          {/* Left: Cart Items List */}
          <div className="cart-items-column">
            <AnimatePresence initial={false}>
              {cart.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -24, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="cart-item-card"
                >
                  <div className="cart-item-img">
                    <img
                      src={item.image}
                      alt={item.name}
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_TOY_IMAGE;
                      }}
                    />
                  </div>

                  <div className="cart-item-details">
                    <div className="cart-item-top">
                      <div>
                        <span className="cart-item-cat">
                          {item.categoryLabel} • {item.ageGroup} yosh
                        </span>
                        <h3 className="cart-item-title">{item.name}</h3>
                      </div>

                      <button
                        type="button"
                        className="cart-remove-btn"
                        onClick={() => onRemoveFromCart(item.id)}
                        aria-label="O‘chirish"
                        title="O‘chirish"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>

                    <div className="cart-item-bottom">
                      <div className="qty-stepper">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          aria-label="Kamaytirish"
                        >
                          <Minus size={15} />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          aria-label="Oshirish"
                        >
                          <Plus size={15} />
                        </button>
                      </div>

                      <div className="cart-item-prices">
                        <span className="item-total-price">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                        {item.quantity > 1 && (
                          <span className="item-unit-price">
                            1 donasi: {formatPrice(item.price)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Right: Checkout Form & Summary */}
          <div className="cart-checkout-column">
            <form className="checkout-card" onSubmit={handleSubmitOrder}>
              <h2 className="checkout-heading">Buyurtmani rasmiylashtirish</h2>

              {/* Delivery Type Switcher */}
              <div className="delivery-type-tabs">
                <button
                  type="button"
                  className={`delivery-tab ${
                    deliveryType === "delivery" ? "active" : ""
                  }`}
                  onClick={() => setDeliveryType("delivery")}
                >
                  <Truck size={17} />
                  <span>Yetkazib berish</span>
                </button>
                <button
                  type="button"
                  className={`delivery-tab ${
                    deliveryType === "pickup" ? "active" : ""
                  }`}
                  onClick={() => setDeliveryType("pickup")}
                >
                  <Store size={17} />
                  <span>Olib ketish</span>
                </button>
              </div>

              {/* Customer Inputs */}
              <div className="form-field">
                <label htmlFor="customerName">Ismingiz *</label>
                <div className="input-with-icon">
                  <User size={17} />
                  <input
                    id="customerName"
                    type="text"
                    placeholder="Masalan: Jasur Karimov"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="customerPhone">Telefon raqamingiz *</label>
                <div className="input-with-icon">
                  <Phone size={17} />
                  <input
                    id="customerPhone"
                    type="tel"
                    placeholder="+998 90 123 45 67"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    required
                  />
                </div>
              </div>

              {deliveryType === "delivery" && (
                <div className="form-field">
                  <label htmlFor="deliveryAddress">Yetkazib berish manzili *</label>
                  <div className="input-with-icon">
                    <MapPin size={17} />
                    <input
                      id="deliveryAddress"
                      type="text"
                      placeholder="Tuman, ko‘cha, uy va xonadon raqami..."
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      required
                    />
                  </div>
                </div>
              )}

              <div className="form-field">
                <label htmlFor="orderNote">Qo‘shimcha izoh (ixtiyoriy)</label>
                <textarea
                  id="orderNote"
                  rows="2"
                  placeholder="Tabriknoma matni yoki kuryer uchun eslatma..."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </div>

              {/* Gift Wrap Checkbox */}
              <label className="gift-wrap-toggle">
                <input
                  type="checkbox"
                  checked={giftWrap}
                  onChange={(e) => setGiftWrap(e.target.checked)}
                />
                <div className="gift-wrap-info">
                  <Gift size={18} />
                  <div>
                    <strong>Bepul bayramona sovg‘a o‘rami</strong>
                    <span>Chiroyli qadoqlash va lenta qo‘shib beriladi</span>
                  </div>
                </div>
              </label>

              {/* Price Summary */}
              <div className="checkout-summary-box">
                <div className="summary-line">
                  <span>O‘yinchoqlar ({totalCount} dona)</span>
                  <strong>{formatPrice(subtotal)}</strong>
                </div>
                <div className="summary-line">
                  <span>Yetkazib berish</span>
                  <strong className={deliveryFee === 0 ? "free-text" : ""}>
                    {deliveryFee === 0 ? "Bepul" : formatPrice(deliveryFee)}
                  </strong>
                </div>
                <div className="summary-total-line">
                  <span>Jami to‘lov:</span>
                  <strong>{formatPrice(grandTotal)}</strong>
                </div>
              </div>

              {errorMsg && (
                <div className="checkout-error-box">
                  <AlertCircle size={17} />
                  <span>{errorMsg}</span>
                </div>
              )}

              <motion.button
                type="submit"
                className="btn btn-primary checkout-submit-btn"
                whileTap={{ scale: 0.98 }}
                disabled={isSubmitting}
              >
                <Send size={18} />
                <span>
                  {isSubmitting
                    ? "Buyurtma yuborilmoqda..."
                    : "Buyurtmani tasdiqlash"}
                </span>
              </motion.button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}