# Assignment 02 — AI Interview Feedback System

Express backend that evaluates technical interview answers using LangChain (`ChatOpenAI` configured for OpenRouter) and `llm.invoke()`.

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

### `POST /interview/evaluate`

**Request Body**
```json
{
  "topic": "JavaScript",
  "difficulty": "beginner",
  "question": "What is a closure in JavaScript?",
  "candidateAnswer": "A closure is when a function is inside another function."
}
```
Optional bonus field: `"referenceAnswer": "..."`.

**Success Response (`200 OK`)**
```json
{
  "response": "Score: 4/10\nVerdict: Partially correct\nStrengths: ...\nMissing concepts: ...\nImproved answer: ...\nFollow-up: ..."
}
```

**Error Responses**
- `400 Bad Request`: Missing, blank, or non-string required fields.
- `502 Bad Gateway`: Upstream LLM failure or empty response.
