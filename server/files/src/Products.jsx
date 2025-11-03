const products = [
  {
    name: "Echo Dot (5th Gen)",
    image: "https://images-na.ssl-images-amazon.com/images/I/61u48FEs4rL._AC_SL1000_.jpg",
    link: "https://www.amazon.com/dp/B09B8V2WXJ?tag=your-affiliate-id",
    description: "Smart speaker with Alexa."
  },
  {
    name: "Fire TV Stick 4K",
    image: "https://images-na.ssl-images-amazon.com/images/I/51A8l+FxFNL._AC_SL1000_.jpg",
    link: "https://www.amazon.com/dp/B079QHML21?tag=your-affiliate-id",
    description: "Stream your favorite shows in 4K."
  }
];

function Products() {
  return (
    <div>
      <h2>Top Amazon Picks</h2>
      <div style={{ display: "flex", gap: 30 }}>
        {products.map((p, idx) => (
          <div key={idx} style={{ border: "1px solid #eee", padding: 15, width: 220 }}>
            <img src={p.image} alt={p.name} style={{ width: 200 }} />
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <a href={p.link} target="_blank" rel="noopener noreferrer">Buy on Amazon</a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;