"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from "react";
import { FREE_SHIPPING_THRESHOLD, PRODUCTS, type Product } from "@/lib/products";

const STORAGE_KEY = "frosty-clay-cart-v1";
const MAX_QTY = 10;

type CartItems = Record<string, number>;

type Action =
  | { type: "hydrate"; items: CartItems }
  | { type: "add"; id: string }
  | { type: "dec"; id: string }
  | { type: "remove"; id: string }
  | { type: "clear" };

function reducer(state: CartItems, action: Action): CartItems {
  switch (action.type) {
    case "hydrate":
      return action.items;
    case "add":
      return { ...state, [action.id]: Math.min((state[action.id] ?? 0) + 1, MAX_QTY) };
    case "dec": {
      const next = (state[action.id] ?? 0) - 1;
      const rest = { ...state };
      delete rest[action.id];
      return next > 0 ? { ...rest, [action.id]: next } : rest;
    }
    case "remove": {
      const rest = { ...state };
      delete rest[action.id];
      return rest;
    }
    case "clear":
      return {};
  }
}

export interface CartLine {
  product: Product;
  qty: number;
}

interface CartContextValue {
  lines: CartLine[];
  count: number;
  subtotal: number;
  shippingLeft: number;
  isOpen: boolean;
  quantityOf: (id: string) => number;
  add: (id: string) => void;
  decrease: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function readStorage(): CartItems {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return {};
    const result: CartItems = {};
    for (const product of PRODUCTS) {
      const qty = (parsed as Record<string, unknown>)[product.id];
      if (typeof qty === "number" && Number.isInteger(qty) && qty > 0) {
        result[product.id] = Math.min(qty, MAX_QTY);
      }
    }
    return result;
  } catch {
    return {};
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(reducer, {} as CartItems);
  const [hydrated, setHydrated] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    dispatch({ type: "hydrate", items: readStorage() });
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage may be unavailable (private mode) – the cart still works in memory */
    }
  }, [items, hydrated]);

  const lines = useMemo<CartLine[]>(
    () =>
      PRODUCTS.filter((p) => items[p.id] > 0).map((product) => ({
        product,
        qty: items[product.id],
      })),
    [items],
  );

  const count = useMemo(() => lines.reduce((n, l) => n + l.qty, 0), [lines]);
  const subtotal = useMemo(() => lines.reduce((sum, l) => sum + l.qty * l.product.price, 0), [lines]);

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      count,
      subtotal,
      shippingLeft: Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal),
      isOpen,
      quantityOf: (id) => items[id] ?? 0,
      add: (id) => dispatch({ type: "add", id }),
      decrease: (id) => dispatch({ type: "dec", id }),
      remove: (id) => dispatch({ type: "remove", id }),
      clear: () => dispatch({ type: "clear" }),
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
    }),
    [lines, count, subtotal, isOpen, items],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
