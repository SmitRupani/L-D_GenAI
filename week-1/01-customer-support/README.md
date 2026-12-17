# Assignment 01 — AI Customer Support Assistant

Express backend that drafts customer support replies grounded in company policy using the OpenAI SDK pointed at OpenRouter (`https://openrouter.ai/api/v1`).

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file from `.env.example` and add your OpenRouter API key:
   ```bash
   cp .env.example .env
   ```
   Update `OPENROUTER_API_KEY` and (optionally) `OPENROUTER_MODEL` and `PORT`.
3. Start the server:
   ```bash
   npm start
   ```

## Endpoint

### `POST /support/reply`

**Request Body**
```json
{
  "customerName": "Rahul",
  "complaint": "I received a damaged product yesterday.",
  "tone": "professional"
}
```
Allowed `tone` values: `professional`, `friendly`, `apologetic`.

**Success Response (`200 OK`)**
```json
{
  "response": "Dear Rahul, ..."
}
```

**Error Responses**
- `400 Bad Request`: Missing, blank, non-string fields, or unsupported `tone`.
- `502 Bad Gateway`: Upstream Gemini API failure or empty response.
