import { motion } from "framer-motion";

export default function ProductList({ products }) {
  if (!products || !products.length) return null;
  return (
    <div style={{
      display: "flex",
      flexWrap: "wrap",
      gap: 36,
      marginTop: 24,
      justifyContent: "center"
    }}>
      {products.map((p, idx) => (
        <motion.div
          key={p.ASIN || idx}
          className="card"
          style={{ width: 250 }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: idx * 0.07 }}
          whileHover={{ scale: 1.04, boxShadow: "0 4px 24px rgba(60,60,100,0.18)" }}
        >
          {p.Images?.Primary?.Large?.URL && (
            <motion.img
              src={p.Images.Primary.Large.URL}
              alt={p.ItemInfo?.Title?.DisplayValue}
              style={{
                width: "100%",
                height: 170,
                objectFit: "cover",
                borderRadius: "14px",
                marginBottom: 12,
                background: "#eee"
              }}
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.4 }}
            />
          )}
          <h3 style={{
            fontSize: "1.1rem",
            fontWeight: 700,
            marginBottom: 6,
            letterSpacing: "0.03em"
          }}>
            {p.ItemInfo?.Title?.DisplayValue || "No Title"}
          </h3>
          <p style={{ marginBottom: 8, fontWeight: 500 }}>
            Price: {p.Offers?.Listings?.[0]?.Price?.DisplayAmount || "Not available"}
          </p>
          <a
            className="buy-btn"
            href={`https://www.amazon.in/dp/${p.ASIN}?tag=YOUR_ASSOCIATE_TAG`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Buy on Amazon
          </a>
        </motion.div>
      ))}
    </div>
  );
}