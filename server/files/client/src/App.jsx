import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ProductFetcher from "./ProductFetcher.jsx";
import Disclaimer from "./Disclaimer.jsx";
import ProductSearch from "./ProductSearch.jsx";
import CategoryProducts from "./CategoryProducts.jsx";
import Logo from "./Logo.jsx";
import "./App.css";

export default function App() {
  const [page, setPage] = useState("search");
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.body.className = dark ? "dark" : "";
  }, [dark]);

  const pages = {
    search: <ProductSearch />,
    games: <CategoryProducts title="Amazon Games" keywords="amazon games" category="VideoGames" />,
    beauty: <CategoryProducts title="Luxury Beauty" keywords="luxury beauty" category="LuxuryBeauty" />,
    disclaimer: <Disclaimer />,
    asin: <ProductFetcher />,
  };

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: 16 }}>
      <nav>
        <span style={{ marginRight: 22 }}>
          <Logo size={40} />
        </span>
        <button className="nav-btn" onClick={() => setPage("search")}>Search</button>
        <button className="nav-btn" onClick={() => setPage("games")}>Amazon Games</button>
        <button className="nav-btn" onClick={() => setPage("beauty")}>Luxury Beauty</button>
        <button className="nav-btn" onClick={() => setPage("disclaimer")}>Affiliate Disclaimer</button>
        <button className="nav-btn" onClick={() => setPage("asin")}>ASIN Lookup</button>
        <span style={{ marginLeft: "auto" }}>
          <DarkToggle dark={dark} setDark={setDark} />
        </span>
      </nav>
      <AnimatePresence mode="wait">
        <motion.div
          key={page}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.35 }}
        >
          <div style={{ padding: "0 8px" }}>
            {pages[page]}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function DarkToggle({ dark, setDark }) {
  return (
    <button
      className="nav-btn"
      style={{
        border: "none",
        background: "none",
        fontSize: "1.2em",
        padding: "0.4em 1em",
      }}
      onClick={() => setDark((d) => !d)}
      aria-label="Toggle Dark Mode"
      title="Toggle dark mode"
    >
      {dark ? "🌙" : "☀️"}
    </button>
  );
}