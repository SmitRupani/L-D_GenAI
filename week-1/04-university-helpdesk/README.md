# Assignment 04 — AI University Helpdesk Agent

Express backend using LangChain `createAgent()` and a custom Zod-validated tool (`get_university_information`) to answer university policy questions without guessing.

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

### `POST /helpdesk/chat`

**Request Body**
```json
{
  "prompt": "What happens if my attendance is 70%?"
}
```

**Success Response (`200 OK`)**
```json
{
  "response": "The university requires a minimum attendance of 75%..."
}
```

**Error Responses**
- `400 Bad Request`: Missing or blank `prompt`.
- `502 Bad Gateway`: Upstream agent failure or empty response.
