# MarketStock API

A stock management API for a market/pharmacy, built with Node.js, Express and SQLite.
This repo holds my weekly implementation work for the Software Development course.

## Requirements

- Node.js 22.5 or newer (uses the built-in `node:sqlite`)

## Setup

```bash
npm install
cp .env.example .env
npm start
```

The API runs on `http://localhost:3000`.

## Endpoints

| Method | Path      | Description         |
| ------ | --------- | ------------------- |
| GET    | `/`       | Welcome message     |
| GET    | `/health` | Health check        |

## Scripts

| Command          | What it does                        |
| ---------------- | ----------------------------------- |
| `npm start`      | Start the server                    |
| `npm run dev`    | Start with auto-reload (needs .env) |
| `npm test`       | Run tests (Jest + Supertest)        |
| `npm run lint`   | Check code style (ESLint)           |
| `npm run format` | Format code (Prettier)              |

## Project structure

```
src/
  app.js          Express app and error handling
  server.js       Starts the server
  db.js           SQLite connection
  errors.js       Custom error classes
  routes/ controllers/ services/ repositories/ middleware/
tests/            Jest tests
docs/             Design notes
```

## Status

Work in progress. The structure and error handling are in place; stock features
(items, stock in/out, low-stock alerts) are being added week by week.
