# Assignment 05 — AI Smart Expense Assistant

Express backend using LangChain `createAgent()` and four deterministic Zod-validated tools (`get_total_expenses`, `get_category_expenses`, `get_expense_breakdown`, `get_budget_status`).

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create `.env` from `.env.example` and add your `OPENROUTER_API_KEY`:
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

### `POST /expenses/chat`

**Request Body**
```json
{
  "prompt": "Where am I spending the most money and how much budget is left?"
}
```

**Success Response (`200 OK`)**
```json
{
  "response": "Shopping is your highest spending category at INR 5,500..."
}
```

**Error Responses**
- `400 Bad Request`: Missing or blank `prompt`.
- `502 Bad Gateway`: Upstream agent failure or empty response.
