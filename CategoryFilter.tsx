// ─── CATEGORY FILTER ─────────────────────────────────────────────────────────
// Horizontal tab strip that filters products by category.
// Maps raw API category strings to human-readable display labels.

interface CategoryFilterProps {
  categories: string[];
  active: string;
  onChange: (category: string) => void;
}

const LABEL_MAP: Record<string, string> = {
  all:               "All Pieces",
  "men's clothing":  "Menswear",
  "women's clothing":"Womenswear",
  jewelery:          "Jewellery",
  electronics:       "Objects",
};

function getLabel(cat: string): string {
  return LABEL_MAP[cat] ?? cat.replace(/\b\w/g, (c) => c.toUpperCase());
}

export default function CategoryFilter({
  categories,
  active,
  onChange,
}: CategoryFilterProps) {
  const tabs = ["all", ...categories];

  return (
    <div
      role="tablist"
      aria-label="Product categories"
      style={{
        display: "flex",
        borderBottom: "1px solid var(--linen)",
        overflowX: "auto",
        scrollbarWidth: "none",
        // hide webkit scrollbar
        msOverflowStyle: "none",
      }}
    >
      {tabs.map((cat) => {
        const isActive = active === cat;

        return (
          <button
            key={cat}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(cat)}
            style={{
              background: "none",
              border: "none",
              // Active underline sits on top of the container's bottom border
              borderBottom: isActive
                ? "1.5px solid var(--obsidian)"
                : "1.5px solid transparent",
              padding: "14px 26px",
              fontFamily: "'Jost'",
              fontWeight: isActive ? 400 : 300,
              fontSize: "11px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: isActive ? "var(--obsidian)" : "var(--slate)",
              cursor: "pointer",
              transition: "all 0.3s ease",
              whiteSpace: "nowrap",
              // Pull the button's bottom border over the container's border
              marginBottom: "-1px",
              outline: "none",
            }}
            onMouseEnter={(e) => {
              if (!isActive)
                (e.currentTarget as HTMLButtonElement).style.color =
                  "var(--charcoal)";
            }}
            onMouseLeave={(e) => {
              if (!isActive)
                (e.currentTarget as HTMLButtonElement).style.color =
                  "var(--slate)";
            }}
          >
            {getLabel(cat)}
          </button>
        );
      })}
    </div>
  );
}
