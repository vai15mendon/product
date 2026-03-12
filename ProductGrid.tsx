import ProductCard from "./ProductCard";
import SkeletonCard from "./SkeletonCard";
import type { Product } from "../types/product";

// ─── PRODUCT GRID ─────────────────────────────────────────────────────────────
// Responsive CSS grid that renders either skeleton loaders or product cards.
// Handles the empty-state and error-state as well.

interface ProductGridProps {
  products: Product[];
  loading: boolean;
  error: string | null;
  skeletonCount?: number;
}

export default function ProductGrid({
  products,
  loading,
  error,
  skeletonCount = 8,
}: ProductGridProps) {
  const gridStyle: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "28px",
  };

  // ── Error state ─────────────────────────────────────────────────────────────
  if (error) {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "80px 24px",
          fontFamily: "'Cormorant Garamond', serif",
          fontWeight: 300,
          fontSize: "22px",
          color: "var(--slate)",
        }}
      >
        {error}
      </div>
    );
  }

  // ── Loading state ───────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div style={gridStyle} aria-busy="true" aria-label="Loading products">
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  // ── Empty state ─────────────────────────────────────────────────────────────
  if (products.length === 0) {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "80px 24px",
          fontFamily: "'Cormorant Garamond', serif",
          fontStyle: "italic",
          fontWeight: 300,
          fontSize: "22px",
          color: "var(--slate)",
        }}
      >
        No pieces found in this category.
      </div>
    );
  }

  // ── Products ────────────────────────────────────────────────────────────────
  return (
    <div style={gridStyle}>
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} index={index} />
      ))}
    </div>
  );
}
