# Assignment 1 — Products API (Pure Node.js)

A REST-style JSON API built with **pure Node.js** (using only built-in modules: `http`, `fs/promises`, `path`, `url`, `crypto`) without Express or any other framework. Data is persisted in a JSON file.

## Student Information

- **Full Name:** Aisha Baglankyzy
- **Group:** SE-2537
- **Student ID (last digit):** 4
- **Variant:** 4 — Products (`/api/products`)
- **Filter field:** `category` (case-insensitive exact match)

---

## Requirements

- **Node.js** LTS v22 or newer
- **npm**

---

## How to Install and Run

1. Install dependencies (none required for runtime):
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   npm start
   ```

3. Start the server in development mode (auto-restart on file changes):
   ```bash
   npm run dev
   ```

By default, the server listens on `http://localhost:3000` (or the port set in the `PORT` environment variable, e.g. `PORT=4000 npm start`).

---

## Project Structure

```text
assignment1-baglankyzy/
├── data/
│   └── products.json                        # Sample records (at least 5) and persistent storage
├── postman/
│   └── assignment1.postman_collection.json  # Postman Collection v2.1 (7 endpoints + 4 error cases)
├── src/
│   ├── server.js                            # HTTP server creation, logger, top-level error handling
│   ├── router.js                            # URL parsing, method & path matching (including :id)
│   ├── handlers.js                          # Route handlers for all endpoints
│   ├── storage.js                           # Async file read/write with fs/promises
│   ├── validate.js                          # Input validation rules for Variant 4 (Products)
│   └── utils.js                             # sendJson(), parseBody() helpers
├── .gitignore
├── package.json                             # "start" and "dev" scripts, zero runtime dependencies
└── README.md
```

---

## Data Model (Variant 4: Products)

**Client-provided fields:**
- `name` (`string`, **required**)
- `category` (`string`, **required**)
- `price` (`number`, **required**, `>= 0`)
- `inStock` (`boolean`, **required**)

**Server-generated fields (read-only; client values are ignored):**
- `id` (`string`, UUID generated via `crypto.randomUUID()`)
- `createdAt` (`string`, ISO 8601 date-time)
- `updatedAt` (`string`, ISO 8601 date-time)

---

## API Endpoints

All JSON responses use `Content-Type: application/json; charset=utf-8` (except `204 No Content`, which has an empty body).

| Method | Path | Description | Success | Errors | curl Example |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `GET` | `/` | API info (name, group, variant, resource, endpoints) | `200` | — | `curl http://localhost:3000/` |
| `GET` | `/api/products` | List all products (optional `?category=<value>` filter) | `200` | — | `curl http://localhost:3000/api/products?category=electronics` |
| `GET` | `/api/products/:id` | Get a single product by ID | `200` | `404` | `curl http://localhost:3000/api/products/<id>` |
| `POST` | `/api/products` | Create a new product (returns `Location` header) | `201` | `400` | `curl -X POST http://localhost:3000/api/products -H "Content-Type: application/json" -d '{"name":"Laptop","category":"electronics","price":1200,"inStock":true}'` |
| `PUT` | `/api/products/:id` | Replace an existing product (all required fields must be sent) | `200` | `400`, `404` | `curl -X PUT http://localhost:3000/api/products/<id> -H "Content-Type: application/json" -d '{"name":"Laptop Pro","category":"electronics","price":1500,"inStock":false}'` |
| `PATCH` | `/api/products/:id` | Partially update a product (validates only sent fields) | `200` | `400`, `404` | `curl -X PATCH http://localhost:3000/api/products/<id> -H "Content-Type: application/json" -d '{"price":1100}'` |
| `DELETE` | `/api/products/:id` | Delete a product by ID | `204` | `404` | `curl -X DELETE http://localhost:3000/api/products/<id>` |

- Any unknown path returns **`404 Not Found`**.
- Any known path with an unsupported HTTP method returns **`405 Method Not Allowed`** with an `Allow` header.
- Unexpected server errors return **`500 Internal Server Error`** without leaking stack traces.

---

## Testing with Postman

A Postman Collection (v2.1) is included at `postman/assignment1.postman_collection.json`.

It contains requests for all 7 endpoints plus 4 error cases:
1. Invalid JSON (`400`)
2. Validation error (`400`)
3. Record not found (`404`)
4. Unsupported method (`405`)

Import the file into Postman, start the server with `npm start`, and run the requests.