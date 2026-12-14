"use client";

import { useCart } from "@/context/CartContext";

export default function Header() {
  const { count, open } = useCart();

  return (
    <header className="header">
      <div className="garland" aria-hidden="true">
        {Array.from({ length: 28 }, (_, i) => (
          <span key={i} className={`bulb bulb--${i % 4}`} style={{ animationDelay: `${(i % 7) * 0.28}s` }} />
        ))}
      </div>
      <div className="header__inner">
        <a href="#top" className="brand">
          <span className="brand__mark" aria-hidden="true">❄</span>
          <span className="brand__name">Frosty Clay Toys</span>
        </a>
        <nav className="nav" aria-label="Main">
          <a href="#shop">Shop</a>
          <a href="#custom">Custom orders</a>
          <a href="#why">Why clay</a>
          <a href="#story">Our story</a>
        </nav>
        <button type="button" className="cart-btn" onClick={open} aria-label={`Open cart, ${count} items`}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6.2" />
            <circle cx="10" cy="20" r="1.2" />
            <circle cx="17" cy="20" r="1.2" />
          </svg>
          <span className="cart-btn__label">Cart</span>
          {count > 0 && (
            <span key={count} className="cart-btn__count">
              {count}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
