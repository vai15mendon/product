# Maison Atelier — Luxury E-Commerce Storefront

A premium product listing page built with **React + TypeScript**.

---

## Project Structure

```
src/
├── styles/
│   └── globals.css          # CSS variables, keyframes, resets, utilities
│
├── types/
│   └── product.ts           # Shared TypeScript interfaces (Product, SortOption…)
│
├── hooks/
│   └── useProducts.ts       # Data fetching, filter & sort logic
│
├── components/
│   ├── Navbar.tsx            # Fixed nav with scroll-blur + icon buttons
│   ├── MarqueeBanner.tsx     # Infinite-scroll announcement ticker
│   ├── HeroSection.tsx       # Editorial season headline
│   ├── CategoryFilter.tsx    # Horizontal tab-strip category filter
│   ├── SortSelect.tsx        # Minimal sort dropdown
│   ├── StarRating.tsx        # SVG stars (filled / half / empty)
│   ├── SkeletonCard.tsx      # Shimmer loading placeholder
│   ├── ProductCard.tsx       # Product tile with hover fx + wishlist
│   ├── ProductGrid.tsx       # Responsive grid (loading / error / empty states)
│   └── Footer.tsx            # Obsidian footer with wordmark
│
├── pages/
│   └── StorePage.tsx         # Composes the full store layout
│
└── App.tsx                   # Root entry — imports globals, renders StorePage
```

---

## Recommended Commit Order

Each commit maps to one file — one concern, one commit.

```
feat: add global CSS design tokens, keyframes, and utility classes
feat: add shared Product TypeScript types
feat: add useProducts data-fetching and filter/sort hook
feat: add Navbar component with scroll-aware glassmorphism
feat: add MarqueeBanner infinite announcement ticker
feat: add HeroSection editorial headline
feat: add CategoryFilter horizontal tab strip
feat: add SortSelect dropdown component
feat: add StarRating SVG component with half-star support
feat: add SkeletonCard shimmer loading placeholder
feat: add ProductCard with hover animations and wishlist toggle
feat: add ProductGrid responsive layout with loading/error/empty states
feat: add Footer with brand wordmark and navigation links
feat: add StorePage composing all layout components
feat: add App root entry point
```

---

## Getting Started

```bash
npm create vite@latest maison-atelier -- --template react-ts
cd maison-atelier
npm install
# Copy the src/ folder into your project
npm run dev
```

---

## Design Tokens

| Token             | Value       | Usage                          |
|-------------------|-------------|--------------------------------|
| `--cream`         | `#f9f6f1`   | Page background                |
| `--parchment`     | `#f0ebe2`   | Card image background          |
| `--linen`         | `#e8e0d3`   | Dividers, borders              |
| `--obsidian`      | `#0e0e0e`   | Primary text, navbar           |
| `--charcoal`      | `#2a2a2a`   | Card titles                    |
| `--slate`         | `#6b6560`   | Secondary / muted text         |
| `--gold`          | `#b8965a`   | Accent — labels, stars, logo   |
| `--gold-light`    | `#d4b07a`   | Marquee text                   |

**Typography:** Cormorant Garamond (display) + Jost (UI)
