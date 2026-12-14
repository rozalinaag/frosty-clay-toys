"use client";

import { useMemo, useState } from "react";
import { CATEGORIES, PRODUCTS, type Category } from "@/lib/products";
import ProductCard from "./ProductCard";

type Filter = "All" | Category;
type Sort = "featured" | "price-asc" | "price-desc" | "name";

export default function Catalog() {
  const [filter, setFilter] = useState<Filter>("All");
  const [sort, setSort] = useState<Sort>("featured");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter(
      (p) =>
        (filter === "All" || p.category === filter) &&
        (q === "" || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)),
    );
    switch (sort) {
      case "price-asc":
        return [...list].sort((a, b) => a.price - b.price);
      case "price-desc":
        return [...list].sort((a, b) => b.price - a.price);
      case "name":
        return [...list].sort((a, b) => a.name.localeCompare(b.name));
      default:
        return list;
    }
  }, [filter, sort, query]);

  const filters: Filter[] = ["All", ...CATEGORIES];

  return (
    <section className="section" id="shop">
      <div className="container">
        <header className="section__head">
          <p className="eyebrow eyebrow--dark">The collection</p>
          <h2 className="section__title">Pick your holiday friend</h2>
          <p className="section__lead">
            Handmade clay toys for the New Year tree and every shelf — each one made by hand in small batches.
          </p>
          <p className="notice">🎄 The shop opens soon — we&rsquo;re already taking pre-orders!</p>
        </header>

        <div className="toolbar">
          <div className="chips" role="group" aria-label="Filter by category">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                className={`chip ${filter === f ? "chip--active" : ""}`}
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="toolbar__right">
            <label className="field">
              <span className="sr-only">Search toys</span>
              <input
                type="search"
                placeholder="Search toys…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <label className="field">
              <span className="sr-only">Sort by</span>
              <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
                <option value="featured">Featured</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
                <option value="name">Name A–Z</option>
              </select>
            </label>
          </div>
        </div>

        <p className="result-count" aria-live="polite">
          {visible.length} {visible.length === 1 ? "toy" : "toys"}
        </p>

        {visible.length > 0 ? (
          <div className="grid">
            {visible.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="empty">
            <p>No toys found. Try a different search or category.</p>
            <button
              type="button"
              className="btn btn--primary btn--small"
              onClick={() => {
                setQuery("");
                setFilter("All");
              }}
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
