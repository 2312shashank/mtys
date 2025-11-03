import { useState } from "react";
import ProductList from "./ProductList.jsx";

export default function ProductFetcher() {
  const [asin, setAsin] = useState("");
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchProduct = async () => {
    setLoading(true);
    setError("");
    setProduct(null);
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ asin }),
      });
      const data = await res.json();
      if (data.ItemsResult?.Items?.length) {
        setProduct(data.ItemsResult.Items[0]);
      } else {
        setError("Product not found or API error.");
      }
    } catch (err) {
      setError("Server error.");
    }
    setLoading(false);
  };

  return (
    <div className="card" style={{ maxWidth: 600, margin: "2rem auto" }}>
      <h2 style={{ marginBottom: 8 }}>Find Amazon Product by ASIN</h2>
      <input
        value={asin}
        onChange={e => setAsin(e.target.value)}
        placeholder="Enter ASIN (e.g. B09G3HRMVB)"
        style={{ marginRight: 10, minWidth: 200 }}
      />
      <button className="buy-btn" onClick={fetchProduct} disabled={loading || !asin}>
        {loading ? "Loading..." : "Fetch Product"}
      </button>
      {error && <p style={{ color: "red", marginTop: 12 }}>{error}</p>}
      {product && <ProductList products={[product]} />}
    </div>
  );
}