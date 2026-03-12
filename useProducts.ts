import { useState, useEffect, useMemo } from "react";
import type { Product, SortOption } from "../types/product";

// ─── HOOK: useProducts ────────────────────────────────────────────────────────
// Fetches all products from the FakeStore API and exposes
// filtered + sorted views, category list, and loading/error state.

interface UseProductsReturn {
  products: Product[];
  filtered: Product[];
  categories: string[];
  loading: boolean;
  error: string | null;
  activeCategory: string;
  setActiveCategory: (cat: string) => void;
  sortBy: SortOption;
  setSortBy: (sort: SortOption) => void;
}

export function useProducts(): UseProductsReturn {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<SortOption>("default");

  // ── Fetch on mount ──────────────────────────────────────────────────────────
  useEffect(() => {
    let cancelled = false;

    fetch("https://fakestoreapi.com/products")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<Product[]>;
      })
      .then((data) => {
        if (!cancelled) {
          setProducts(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError("Unable to load products. Please try again.");
          setLoading(false);
        }
      });

    return () => { cancelled = true; };
  }, []);

  // ── Derived: unique categories ──────────────────────────────────────────────
  const categories = useMemo(
    () => [...new Set(products.map((p) => p.category))],
    [products]
  );

  // ── Derived: filter + sort ──────────────────────────────────────────────────
  const filtered = useMemo(() => {
    const base =
      activeCategory === "all"
        ? [...products]
        : products.filter((p) => p.category === activeCategory);

    return base.sort((a, b) => {
      switch (sortBy) {
        case "price-asc":  return a.price - b.price;
        case "price-desc": return b.price - a.price;
        case "rating":     return b.rating.rate - a.rating.rate;
        default:           return 0;
      }
    });
  }, [products, activeCategory, sortBy]);

  return {
    products,
    filtered,
    categories,
    loading,
    error,
    activeCategory,
    setActiveCategory,
    sortBy,
    setSortBy,
  };
}
