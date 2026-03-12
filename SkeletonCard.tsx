// ─── SKELETON CARD ────────────────────────────────────────────────────────────
// Shimmer placeholder shown while products are loading.
// Mirrors the exact proportions of <ProductCard> to prevent layout shift.

export default function SkeletonCard() {
  const shimmerBase: React.CSSProperties = {
    background:
      "linear-gradient(90deg, var(--parchment) 25%, var(--linen) 50%, var(--parchment) 75%)",
    backgroundSize: "800px 100%",
    animation: "shimmer 1.6s infinite",
    borderRadius: "2px",
  };

  return (
    <div
      aria-hidden="true"
      role="presentation"
      style={{
        background: "#fff",
        borderRadius: "2px",
        overflow: "hidden",
        boxShadow: "var(--shadow-soft)",
      }}
    >
      {/* Image placeholder */}
      <div style={{ ...shimmerBase, height: "320px", borderRadius: 0 }} />

      {/* Text placeholders */}
      <div
        style={{
          padding: "24px 20px",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
        }}
      >
        {/* Stars row */}
        <div style={{ ...shimmerBase, height: "10px", width: "50%" }} />

        {/* Title line 1 */}
        <div
          style={{
            ...shimmerBase,
            height: "14px",
            width: "85%",
            animationDelay: "0.1s",
          }}
        />

        {/* Title line 2 */}
        <div
          style={{
            ...shimmerBase,
            height: "14px",
            width: "65%",
            animationDelay: "0.2s",
          }}
        />

        {/* Price + button row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "4px",
            paddingTop: "12px",
            borderTop: "1px solid var(--parchment)",
          }}
        >
          <div style={{ ...shimmerBase, height: "22px", width: "28%" }} />
          <div style={{ ...shimmerBase, height: "34px", width: "36%" }} />
        </div>
      </div>
    </div>
  );
}
