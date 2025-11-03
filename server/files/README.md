# mtys — Gen Z Amazon Affiliate Site

> Premium affiliate shopping experience for Gen Z.  
> Minimal UI, vibrant abstract logo, curated games & luxury beauty.

![mtys logo](client/public/logo.svg)

## Features

- Modern minimal design, responsive, dark mode
- Abstract Gen Z logo (no “mtys” letters)
- Product search by keyword
- Curated categories: Amazon Games & Luxury Beauty (with “Load More” for all products)
- ASIN direct lookup
- Premium “Buy” buttons, affiliate disclaimer
- Animations with Framer Motion

## Quickstart

1. **Backend**
   - `cd server`
   - `npm install && npm start`
   - Fill your Amazon API keys in `.env`

2. **Frontend**
   - `cd client`
   - `npm install && npm run dev`
   - Visit [localhost:5173](http://localhost:5173)

## Deployment

### Frontend

- Deploy to [Vercel](https://vercel.com/) or [Netlify](https://netlify.com/).
- In dashboard, set project root to `client` and build command to `npm run build`.

### Backend

- Deploy to [Fly.io](https://fly.io/) or [Render](https://render.com/).
- Use `server` directory as root.
- For Docker:  
  ```
  docker build -t mtys-api .
  docker run -p 4000:4000 --env-file .env mtys-api
  ```
- For Fly.io:  
  ```
  flyctl launch
  ```

- Set environment variables for Amazon API keys in dashboard or `.env`.

### Custom Domains

- Add your domain in Vercel/Netlify (frontend) and Fly.io/Render (backend).
- Update DNS records as instructed in your provider’s dashboard.
- Frontend: `mtys.xyz` (or `www.mtys.xyz`)
- Backend: `api.mtys.xyz`

## Logo

- Abstract shopping bag + spark, vibrant gradient.
- SVG in `client/public/logo.svg`

## Security

**Never expose your Amazon API keys on the frontend.**
