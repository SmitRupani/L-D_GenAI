# Assignment 03 — AI Career Research Assistant

Express backend using LangChain `createAgent()` and `TavilySearch` to research current job market requirements and generate a personalized learning roadmap.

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

### `POST /career/analyze`

**Request Body**
```json
{
  "targetRole": "Backend Developer",
  "currentSkills": ["JavaScript", "Node.js", "Express", "MongoDB"],
  "experienceLevel": "Fresher",
  "location": "India"
}
```
Optional bonus field: `"weeksAvailable": 6` (integer 1–52, defaults to `4`).

**Success Response (`200 OK`)**
```json
{
  "response": "..."
}
```

**Error Responses**
- `400 Bad Request`: Invalid or missing required fields.
- `502 Bad Gateway`: Upstream agent/search failure or empty response.
