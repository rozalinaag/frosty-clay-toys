"use client";

import { useEffect } from "react";
import { useCart } from "@/context/CartContext";
import { whatsappLink } from "@/lib/contact";
import { FREE_SHIPPING_THRESHOLD, formatPrice } from "@/lib/products";

export default function CartDrawer() {
  const { lines, count, subtotal, shippingLeft, isOpen, close, add, decrease, remove, clear } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, close]);

  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const shipping = subtotal === 0 || shippingLeft === 0 ? 0 : 6;

  const orderMessage = [
    "Hi! I'd like to pre-order from Frosty Clay Toys:",
    ...lines.map(({ product, qty }) => `• ${qty} × ${product.name} — ${formatPrice(product.price * qty)}`),
    `Subtotal: ${formatPrice(subtotal)}`,
  ].join("\n");

  return (
    <div className={`drawer ${isOpen ? "drawer--open" : ""}`} aria-hidden={!isOpen}>
      <div className="drawer__overlay" onClick={close} />
      <aside className="drawer__panel" role="dialog" aria-modal="true" aria-label="Shopping cart">
        <header className="drawer__head">
          <h2>Your cart {count > 0 && <small>({count})</small>}</h2>
          <button type="button" className="icon-btn" onClick={close} aria-label="Close cart" tabIndex={isOpen ? 0 : -1}>
            ✕
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="drawer__empty">
            <img src="/images/mushroom.jpg" alt="" width={800} height={1000} className="drawer__art" />
            <h3>Your cart is empty</h3>
            <p>Add a few clay friends and they will show up here.</p>
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => {
                close();
                window.location.hash = "shop";
              }}
              tabIndex={isOpen ? 0 : -1}
            >
              Browse toys
            </button>
          </div>
        ) : (
          <>
            <div className="shipbar">
              <p>
                {shippingLeft > 0 ? (
                  <>
                    Add <strong>{formatPrice(shippingLeft)}</strong> more for free shipping
                  </>
                ) : (
                  <>🎁 You&rsquo;ve unlocked <strong>free shipping</strong>!</>
                )}
              </p>
              <div className="shipbar__track">
                <div className="shipbar__fill" style={{ width: `${progress}%` }} />
              </div>
            </div>

            <ul className="lines">
              {lines.map(({ product, qty }) => (
                <li key={product.id} className="line">
                  <div className="line__art">
                    <img src={product.image} alt={product.name} width={160} height={200} />
                  </div>
                  <div className="line__info">
                    <p className="line__name">{product.name}</p>
                    <p className="line__price">{formatPrice(product.price)}</p>
                    <div className="qty">
                      <button type="button" onClick={() => decrease(product.id)} aria-label={`Decrease quantity of ${product.name}`} tabIndex={isOpen ? 0 : -1}>
                        −
                      </button>
                      <span aria-live="polite">{qty}</span>
                      <button type="button" onClick={() => add(product.id)} disabled={qty >= 10} aria-label={`Increase quantity of ${product.name}`} tabIndex={isOpen ? 0 : -1}>
                        +
                      </button>
                    </div>
                  </div>
                  <div className="line__side">
                    <strong>{formatPrice(product.price * qty)}</strong>
                    <button type="button" className="link-btn" onClick={() => remove(product.id)} tabIndex={isOpen ? 0 : -1}>
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="drawer__foot">
              <dl className="totals">
                <div>
                  <dt>Subtotal</dt>
                  <dd>{formatPrice(subtotal)}</dd>
                </div>
                <div>
                  <dt>Shipping</dt>
                  <dd>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd>
                </div>
                <div className="totals__total">
                  <dt>Total</dt>
                  <dd>{formatPrice(subtotal + shipping)}</dd>
                </div>
              </dl>
              <a
                className="btn btn--whatsapp btn--block"
                href={whatsappLink(orderMessage)}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={isOpen ? 0 : -1}
              >
                Pre-order on WhatsApp
              </a>
              <p className="preorder-note">
                The shop opens soon. Send your cart to us on WhatsApp and we will confirm your pre-order.
              </p>
              <button type="button" className="link-btn link-btn--center" onClick={clear} tabIndex={isOpen ? 0 : -1}>
                Clear cart
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
