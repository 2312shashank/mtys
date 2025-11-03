import express from 'express';
import fetch from 'node-fetch';
import aws4 from 'aws4';

const app = express();
app.use(express.json());

const accessKey = "YOUR_ACCESS_KEY";
const secretKey = "YOUR_SECRET_KEY";
const associateTag = "YOUR_ASSOCIATE_TAG";
const host = "webservices.amazon.in";
const region = "us-east-1"; // Change for your marketplace

// Helper to sign and proxy PA API request
app.post('/api/products', async (req, res) => {
  const { asin } = req.body;

  const payload = {
    ItemIds: [asin],
    Resources: ["ItemInfo.Title", "Offers.Listings.Price", "Images.Primary.Large"],
    PartnerTag: associateTag,
    PartnerType: "Associates",
    Marketplace: "www.amazon.in"
  };

  const opts = {
    host,
    method: 'POST',
    path: '/paapi5/getitems',
    service: 'ProductAdvertisingAPI',
    region,
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify(payload)
  };

  aws4.sign(opts, { accessKeyId: accessKey, secretAccessKey: secretKey });

  try {
    const response = await fetch(`https://${host}${opts.path}`, {
      method: 'POST',
      headers: opts.headers,
      body: opts.body
    });

    const data = await response.json();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(4000, () => console.log('Backend running on http://localhost:4000'));