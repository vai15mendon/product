import type { SortOption } from "../types/product";

// ─── SORT SELECT ──────────────────────────────────────────────────────────────
// Minimal unstyled <select> for choosing sort order.
// Styled to match the luxury typographic system.

interface SortSelectProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

const OPTIONS: { value: SortOption; label: string }[] = [
  { value: "default",    label: "Featured"           },
  { value: "price-asc",  label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating",     label: "Top Rated"          },
];

export default function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <div
      style={{ display: "flex", alignItems: "center", gap: "10px" }}
    >
      <label
        htmlFor="sort-select"
        style={{
          fontFamily: "'Jost'",
          fontWeight: 300,
          fontSize: "10px",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "var(--slate)",
          userSelect: "none",
        }}
      >
        Sort
      </label>

      <select
        id="sort-select"
        value={value}
        onChange={(e) => onChange(e.target.value as SortOption)}
        style={{
          background: "none",
          border: "none",
          borderBottom: "1px solid var(--linen)",
          padding: "4px 24px 4px 4px",
          fontFamily: "'Jost'",
          fontWeight: 300,
          fontSize: "11px",
          letterSpacing: "0.12em",
          color: "var(--obsidian)",
          cursor: "pointer",
          appearance: "none",
          WebkitAppearance: "none",
          outline: "none",
        }}
      >
        {OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
