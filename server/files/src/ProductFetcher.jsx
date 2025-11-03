import { useState } from "react";

export default function ProductFetcher() {
  const [asin, setAsin] = useState("");
  const [product, setProduct] = useState(null);

  const fetchProduct = async () => {
    const res = await fetch("http://localhost:4000/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ asin }),
    });
    const data = await res.json();
    setProduct(data.ItemsResult?.Items[0]);
  };

  return (
    <div>
      <input
        value={asin}
        onChange={e => setAsin(e.target.value)}
        placeholder="Enter ASIN (e.g. B09G3HRMVB)"
      />
      <button onClick={fetchProduct}>Fetch Product</button>
      {product && (
        <div>
          <h3>{product.ItemInfo.Title.DisplayValue}</h3>
          <img src={product.Images.Primary.Large.URL} alt={product.ItemInfo.Title.DisplayValue} />
          <p>Price: {product.Offers.Listings[0].Price.DisplayAmount}</p>
          <a
            href={`https://www.amazon.in/dp/${product.ASIN}?tag=YOUR_ASSOCIATE_TAG`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Buy on Amazon
          </a>
        </div>
      )}
    </div>
  );
}