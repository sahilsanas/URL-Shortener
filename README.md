# URL Shortener

A simple Node.js and Express application to shorten URLs and track analytics.

## Features

- Shorten long URLs
- Redirect using short URLs
- Track visit analytics

## Endpoints

- `POST /url` — Create a new short URL
  - Body: `{ "url": "https://example.com" }`
- `GET /:shortID` — Redirect to the original URL
- `GET /url/analytics/:shortID` — Get analytics for a short URL

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file in the project root with:
   ```env
   MONGO_URL="your_mongodb_connection-string"
   ```
3. Start the server:
   ```bash
   npm start
   ```
4. MongoDB must be running locally or update the `MONGO_URL` in `.env` to your connection string.

## Example Usage

- Create a short URL:
  ```bash
  curl -X POST http://localhost:8000/url -H "Content-Type: application/json" -d '{"url": "https://example.com"}'
  ```
- Redirect:
  Visit `http://localhost:8000/<shortID>` in your browser.
- Get analytics:
  ```bash
  curl http://localhost:8000/url/analytics/<shortID>
  ```
