import { useState, useEffect } from "react";

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
// Fixed top navigation with scroll-aware glass blur, brand lockup,
// and icon controls for search, bag, and account.

interface NavbarProps {
  cartCount?: number;
}

export default function Navbar({ cartCount = 0 }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: scrolled ? "rgba(249,246,241,0.94)" : "var(--cream)",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: `1px solid ${scrolled ? "var(--linen)" : "transparent"}`,
        transition: "all 0.4s ease",
        padding: "0 48px",
        height: "68px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      {/* ── Left Links ──────────────────────────────────────────────────────── */}
      <div style={{ display: "flex", gap: "32px", flex: 1 }}>
        {["Collections", "New In", "Editorial"].map((item) => (
          <a
            key={item}
            href="#"
            style={{
              fontFamily: "'Jost'",
              fontWeight: 300,
              fontSize: "11px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--slate)",
              textDecoration: "none",
              transition: "color 0.25s ease",
            }}
            onMouseEnter={(e) =>
              ((e.target as HTMLAnchorElement).style.color = "var(--obsidian)")
            }
            onMouseLeave={(e) =>
              ((e.target as HTMLAnchorElement).style.color = "var(--slate)")
            }
          >
            {item}
          </a>
        ))}
      </div>

      {/* ── Brand Logo ──────────────────────────────────────────────────────── */}
      <div style={{ flex: 1, textAlign: "center", userSelect: "none" }}>
        <span
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: 300,
            fontSize: "24px",
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "var(--obsidian)",
          }}
        >
          Maison
        </span>
        <span
          style={{
            fontFamily: "'Jost'",
            fontWeight: 200,
            fontSize: "11px",
            letterSpacing: "0.5em",
            textTransform: "uppercase",
            color: "var(--gold)",
            display: "block",
            marginTop: "-3px",
          }}
        >
          Atelier
        </span>
      </div>

      {/* ── Right Icons ─────────────────────────────────────────────────────── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "24px",
          flex: 1,
          justifyContent: "flex-end",
        }}
      >
        {/* Search */}
        <IconButton label="Search">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </IconButton>

        {/* Bag with badge */}
        <IconButton label="Bag" badge={cartCount}>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
        </IconButton>

        {/* Account */}
        <IconButton label="Account">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </IconButton>
      </div>
    </nav>
  );
}

// ── Sub-component: generic icon button ────────────────────────────────────────
function IconButton({
  children,
  label,
  badge = 0,
}: {
  children: React.ReactNode;
  label: string;
  badge?: number;
}) {
  return (
    <button
      aria-label={label}
      style={{
        background: "none",
        border: "none",
        cursor: "pointer",
        color: "var(--slate)",
        padding: "4px",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "color 0.25s ease",
      }}
      onMouseEnter={(e) =>
        ((e.currentTarget as HTMLButtonElement).style.color = "var(--obsidian)")
      }
      onMouseLeave={(e) =>
        ((e.currentTarget as HTMLButtonElement).style.color = "var(--slate)")
      }
    >
      {children}
      {badge > 0 && (
        <span
          style={{
            position: "absolute",
            top: "-2px",
            right: "-4px",
            background: "var(--obsidian)",
            color: "#fff",
            width: "16px",
            height: "16px",
            borderRadius: "50%",
            fontSize: "9px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "'Jost'",
            fontWeight: 400,
          }}
        >
          {badge}
        </span>
      )}
    </button>
  );
}
