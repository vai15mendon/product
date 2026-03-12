// ─── MARQUEE BANNER ───────────────────────────────────────────────────────────
// Infinite scrolling announcement strip in obsidian + gold.
// Duplicates the text string to create a seamless loop.

const ANNOUNCEMENTS = [
  "Free Shipping on Orders Over $200",
  "New Arrivals Every Thursday",
  "Complimentary Gift Wrapping",
  "Sustainable & Ethically Sourced",
  "Exclusive Member Offers",
];

export default function MarqueeBanner() {
  const text = ANNOUNCEMENTS.join("  ·  ");

  return (
    <div
      style={{
        background: "var(--obsidian)",
        color: "var(--gold-light)",
        height: "36px",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        // Sits directly below the fixed 68px navbar
        marginTop: "68px",
      }}
      aria-label="Announcements"
    >
      {/* Two copies of the text side-by-side; CSS animation slides left by 50% */}
      <div
        style={{
          display: "flex",
          whiteSpace: "nowrap",
          animation: "marquee 22s linear infinite",
          fontFamily: "'Jost'",
          fontWeight: 300,
          fontSize: "10px",
          letterSpacing: "0.22em",
          textTransform: "uppercase",
        }}
        aria-hidden="true"
      >
        {[text, text].map((t, i) => (
          <span key={i} style={{ paddingRight: "80px" }}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
