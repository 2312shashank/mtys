import { useState } from "react";
import ProductList from "./ProductList.jsx";

export default function ProductSearch() {
  const [keyword, setKeyword] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const handleSearch = async (reset = true) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keyword, page: reset ? 1 : page }),
      });
      const data = await res.json();
      if (data.SearchResult?.Items?.length) {
        setResults(reset ? data.SearchResult.Items : [...results, ...data.SearchResult.Items]);
        setHasMore(data.SearchResult.Items.length > 0);
        setPage(reset ? 2 : page + 1);
      } else {
        setError("No results found.");
        setHasMore(false);
      }
    } catch (err) {
      setError("Search error.");
    }
    setLoading(false);
  };

  return (
    <div className="card" style={{ maxWidth: 700, margin: "2rem auto" }}>
      <h2 style={{ marginBottom: 12 }}>Search Amazon Products</h2>
      <input
        value={keyword}
        onChange={e => setKeyword(e.target.value)}
        placeholder="Enter keyword (e.g. 'makeup', 'game')"
        style={{ marginRight: 10, minWidth: 250 }}
      />
      <button className="buy-btn" onClick={() => handleSearch(true)} disabled={loading || !keyword}>
        {loading ? "Searching..." : "Search"}
      </button>
      {error && <p style={{ color: "red", marginTop: 12 }}>{error}</p>}
      <ProductList products={results} />
      {hasMore && results.length > 0 && (
        <button
          className="buy-btn"
          style={{ margin: "2rem auto", display: "block" }}
          onClick={() => handleSearch(false)}
        >
          Load More
        </button>
      )}
    </div>
  );
}