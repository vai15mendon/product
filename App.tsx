import "./styles/globals.css";
import StorePage from "./pages/StorePage";

// ─── APP ROOT ─────────────────────────────────────────────────────────────────
// Single entry point. Import global styles here so they load once.
// All routing would be added here in a multi-page build.

export default function App() {
  return <StorePage />;
}
