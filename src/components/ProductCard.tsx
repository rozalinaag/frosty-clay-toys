"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";
import { formatPrice, type Product } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  const { add, quantityOf } = useCart();
  const [justAdded, setJustAdded] = useState(false);
  const inCart = quantityOf(product.id);

  useEffect(() => {
    if (!justAdded) return;
    const t = window.setTimeout(() => setJustAdded(false), 1400);
    return () => window.clearTimeout(t);
  }, [justAdded]);

  return (
    <article className="card">
      <div className="card__media">
        {product.badge && <span className={`badge badge--${product.badge.toLowerCase()}`}>{product.badge}</span>}
        <img
          src={product.image}
          alt={`${product.name} – handmade clay Christmas ornament`}
          width={800}
          height={1000}
          loading="lazy"
          className="card__img"
        />
      </div>
      <div className="card__body">
        <p className="card__category">{product.category}</p>
        <h3 className="card__title">{product.name}</h3>
        <p className="card__desc">{product.description}</p>
        <div className="card__footer">
          <span className="card__price">{formatPrice(product.price)}</span>
          <button
            type="button"
            className={`btn btn--small ${justAdded ? "btn--done" : "btn--primary"}`}
            onClick={() => {
              add(product.id);
              setJustAdded(true);
            }}
          >
            {justAdded ? "Added ✓" : inCart > 0 ? `Add another (${inCart})` : "Add to cart"}
          </button>
        </div>
      </div>
    </article>
  );
}
