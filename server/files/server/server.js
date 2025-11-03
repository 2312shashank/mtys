import express from "express";
import fetch from "node-fetch";
import aws4 from "aws4";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(express.json());

const {
  AWS_ACCESS_KEY,
  AWS_SECRET_KEY,
  AWS_ASSOCIATE_TAG,
  AWS_REGION,
  AWS_HOST,
  AWS_MARKETPLACE,
} = process.env;

function signAndFetch(payload, path = "/paapi5/getitems") {
  const opts = {
    host: AWS_HOST,
    method: "POST",
    path,
    service: "ProductAdvertisingAPI",
    region: AWS_REGION,
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json"
    },
    body: JSON.stringify(payload)
  };
  aws4.sign(opts, {
    accessKeyId: AWS_ACCESS_KEY,
    secretAccessKey: AWS_SECRET_KEY
  });
  return fetch(`https://${AWS_HOST}${opts.path}`, {
    method: "POST",
    headers: opts.headers,
    body: opts.body
  });
}

// ASIN lookup
app.post("/api/products", async (req, res) => {
  const { asin } = req.body;
  if (!asin) return res.status(400).json({ error: "Missing ASIN" });

  const payload = {
    ItemIds: [asin],
    Resources: [
      "ItemInfo.Title",
      "Offers.Listings.Price",
      "Images.Primary.Large"
    ],
    PartnerTag: AWS_ASSOCIATE_TAG,
    PartnerType: "Associates",
    Marketplace: AWS_MARKETPLACE
  };

  try {
    const response = await signAndFetch(payload);
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Keyword/category search with pagination
app.post("/api/search", async (req, res) => {
  const { keyword, category, page = 1 } = req.body;
  if (!keyword && !category) return res.status(400).json({ error: "Missing keyword or category" });

  const payload = {
    Keywords: keyword,
    Resources: [
      "ItemInfo.Title",
      "Offers.Listings.Price",
      "Images.Primary.Large"
    ],
    PartnerTag: AWS_ASSOCIATE_TAG,
    PartnerType: "Associates",
    Marketplace: AWS_MARKETPLACE,
    SearchIndex: category || "All",
    ItemPage: page
  };

  try {
    const response = await signAndFetch(payload, "/paapi5/searchitems");
    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});