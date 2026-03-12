// ─── STAR RATING ─────────────────────────────────────────────────────────────
// Renders up to 5 SVG stars — filled, half-filled (linear-gradient), or empty.
// Displays the review count alongside.

interface StarRatingProps {
  rate: number;   // 0 – 5, supports decimals
  count: number;  // number of reviews
}

export default function StarRating({ rate, count }: StarRatingProps) {
  const stars = Array.from({ length: 5 }, (_, i) => {
    const filled = i < Math.floor(rate);
    const half   = !filled && i < rate;
    return { filled, half };
  });

  return (
    <div
      style={{ display: "flex", alignItems: "center", gap: "6px" }}
      aria-label={`${rate.toFixed(1)} out of 5 stars, ${count} reviews`}
    >
      <div style={{ display: "flex", gap: "2px" }} aria-hidden="true">
        {stars.map((s, i) => (
          <StarIcon key={i} filled={s.filled} half={s.half} index={i} />
        ))}
      </div>

      <span
        style={{
          fontFamily: "'Jost'",
          fontWeight: 300,
          fontSize: "11px",
          letterSpacing: "0.08em",
          color: "var(--slate)",
        }}
      >
        ({count})
      </span>
    </div>
  );
}

// ── Sub-component: single star ────────────────────────────────────────────────
function StarIcon({
  filled,
  half,
  index,
}: {
  filled: boolean;
  half: boolean;
  index: number;
}) {
  // Unique gradient ID per star instance to avoid SVG defs collisions
  const gradId = `star-half-${index}`;

  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill={filled ? "var(--gold)" : half ? `url(#${gradId})` : "none"}
      stroke="var(--gold)"
      strokeWidth="1.5"
    >
      {half && (
        <defs>
          <linearGradient id={gradId} x1="0" x2="1" y1="0" y2="0">
            <stop offset="50%" stopColor="var(--gold)" />
            <stop offset="50%" stopColor="transparent" />
          </linearGradient>
        </defs>
      )}
      <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
    </svg>
  );
}
