import { useState } from "react";
import StarRating from "./StarRating";
import type { Product } from "../types/product";

// ─── PRODUCT CARD ─────────────────────────────────────────────────────────────
// The centrepiece of the store.
// Features:
//   • Staggered fade-up entrance animation (index-driven delay)
//   • Image scale + card lift on hover
//   • Glassmorphism wishlist toggle (appears on hover)
//   • Category badge (top-left, glassmorphism)
//   • "Add to Bag" button with transient confirmation state

interface ProductCardProps {
  product: Product;
  index: number;
}

// Human-readable category labels (mirrors CategoryFilter mapping)
function formatCategory(raw: string): string {
  return raw.split("'")[0].replace(/\b\w/g, (c) => c.toUpperCase());
}

export default function ProductCard({ product, index }: ProductCardProps) {
  const [hovered, setHovered]       = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const [added, setAdded]           = useState(false);

  // Stagger entrance per row of 8
  const animationDelay = `${(index % 8) * 0.07}s`;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    setWishlisted((w) => !w);
  };

  return (
    <article
      className="animate-fade-up"
      style={{ animationDelay, opacity: 0 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        style={{
          background: "#ffffff",
          borderRadius: "2px",
          overflow: "hidden",
          boxShadow: hovered ? "var(--shadow-hover)" : "var(--shadow-soft)",
          transform: hovered ? "translateY(-6px)" : "translateY(0)",
          transition: "var(--transition)",
          cursor: "pointer",
          display: "flex",
          flexDirection: "column",
          height: "100%",
        }}
      >
        {/* ── Image area ──────────────────────────────────────────────────── */}
        <div
          style={{
            position: "relative",
            height: "320px",
            background: "var(--parchment)",
            overflow: "hidden",
            flexShrink: 0,
          }}
        >
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              padding: "28px",
              transform: hovered ? "scale(1.06)" : "scale(1)",
              transition:
                "transform 0.65s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
            }}
          />

          {/* Subtle dark veil on hover */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "rgba(14,14,14,0.03)",
              opacity: hovered ? 1 : 0,
              transition: "opacity 0.4s ease",
              pointerEvents: "none",
            }}
          />

          {/* Category badge — top left */}
          <div
            style={{
              position: "absolute",
              top: "14px",
              left: "14px",
              background: "rgba(255,255,255,0.88)",
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
              padding: "4px 10px",
              fontFamily: "'Jost'",
              fontWeight: 400,
              fontSize: "9px",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "var(--slate)",
              borderRadius: "1px",
            }}
          >
            {formatCategory(product.category)}
          </div>

          {/* Wishlist button — top right, visible on hover or when active */}
          <button
            aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
            onClick={handleWishlist}
            style={{
              position: "absolute",
              top: "14px",
              right: "14px",
              background: wishlisted
                ? "var(--obsidian)"
                : "rgba(255,255,255,0.92)",
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
              border: "none",
              borderRadius: "50%",
              width: "36px",
              height: "36px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              opacity: hovered || wishlisted ? 1 : 0,
              transform: hovered || wishlisted ? "scale(1)" : "scale(0.8)",
              transition: "all 0.3s ease",
              boxShadow: "0 2px 12px rgba(0,0,0,0.12)",
            }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill={wishlisted ? "#fff" : "none"}
              stroke={wishlisted ? "#fff" : "var(--obsidian)"}
              strokeWidth="1.5"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
        </div>

        {/* ── Info area ───────────────────────────────────────────────────── */}
        <div
          style={{
            padding: "22px 20px 20px",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
            flex: 1,
          }}
        >
          <StarRating rate={product.rating.rate} count={product.rating.count} />

          <h3
            className="line-clamp-2"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 400,
              fontSize: "17px",
              lineHeight: "1.45",
              color: "var(--charcoal)",
              letterSpacing: "0.01em",
              minHeight: "50px",
            }}
          >
            {product.title}
          </h3>

          {/* Price + CTA */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: "auto",
              paddingTop: "14px",
              borderTop: "1px solid var(--parchment)",
            }}
          >
            <span
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 500,
                fontSize: "22px",
                letterSpacing: "0.02em",
                color: "var(--obsidian)",
              }}
            >
              ${product.price.toFixed(2)}
            </span>

            <button
              onClick={handleAddToCart}
              style={{
                background: added
                  ? "var(--gold)"
                  : hovered
                  ? "var(--obsidian)"
                  : "transparent",
                color: added || hovered ? "#fff" : "var(--obsidian)",
                border: `1px solid ${added ? "var(--gold)" : "var(--obsidian)"}`,
                padding: "9px 18px",
                fontFamily: "'Jost'",
                fontWeight: 300,
                fontSize: "10px",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                cursor: "pointer",
                borderRadius: "1px",
                transition: "all 0.35s ease",
                whiteSpace: "nowrap",
              }}
            >
              {added ? "✓  Added" : "Add to Bag"}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
