# Assignment 06 — AI Shopping Advisor and Market Comparison Agent

Express backend combining three internal store-catalog tools (`search_product`, `filter_products`, `check_stock`) with `TavilySearch` for external market comparisons.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create `.env` from `.env.example` and add your `OPENROUTER_API_KEY` and `TAVILY_API_KEY`:
   ```bash
   cp .env.example .env
   ```
3. Start the server:
   ```bash
   npm start
   ```

## Endpoints

### `GET /health`
Returns `200 OK` with `{"status": "ok"}`.

### `POST /shopping/chat`

**Request Body**
```json
{
  "prompt": "I am a software engineering student looking for a laptop within 60000 with at least 16GB RAM. What should I buy from your store?"
}
```

**Success Response (`200 OK`)**
```json
{
  "response": "The ASUS Vivobook costs INR 55,000..."
}
```

**Error Responses**
- `400 Bad Request`: Missing or blank `prompt`.
- `502 Bad Gateway`: Upstream agent/search failure or empty response.
