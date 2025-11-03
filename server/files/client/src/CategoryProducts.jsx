import { useEffect, useState } from "react";
import ProductList from "./ProductList.jsx";

export default function CategoryProducts({ title, keywords, category }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    fetchCategoryProducts(1, true);
    // eslint-disable-next-line
  }, [keywords, category]);

  async function fetchCategoryProducts(pageNum = 1, reset = false) {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keyword: keywords, category, page: pageNum }),
      });
      const data = await res.json();
      const newProducts = data.SearchResult?.Items || [];
      setHasMore(newProducts.length > 0);
      setProducts(reset ? newProducts : [...products, ...newProducts]);
      setPage(pageNum);
    } catch (err) {
      setError("API error.");
    }
    setLoading(false);
  }

  return (
    <div>
      <h2 style={{
        fontSize: "2em",
        fontWeight: 700,
        margin: "2rem 0 1rem 0",
        letterSpacing: "0.02em"
      }}>{title}</h2>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      <ProductList products={products} />
      {hasMore && !loading && products.length > 0 && (
        <button
          className="buy-btn"
          style={{ margin: "2rem auto", display: "block" }}
          onClick={() => fetchCategoryProducts(page + 1, false)}
        >
          Load More
        </button>
      )}
    </div>
  );
}