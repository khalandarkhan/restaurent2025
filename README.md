# Restaurant Ordering API

A small example REST API for a restaurant ordering system built with Node.js and Express. It's intended as a lightweight learning/demo project and uses an in-memory data store by default. Auth is provided with bcrypt (password hashing) and JWT for login sessions.

## Features

- Menu CRUD (list, add, update, delete)
- Customer management (list, add)
- Orders (create, view, update items, update status)
- Authentication (signup, login) — returns a JWT
- Simple pluggable DB connection module with an in-memory fallback

## Tech stack

- Node.js (ES modules)
- Express
- express-validator
- bcryptjs
- jsonwebtoken
- dotenv
- morgan

## Quick start

1. Install dependencies

```powershell
npm install
```

2. Create environment file (optional)

Copy `.env.example` (if present) or create a `.env` and set any of:

```
PORT=3000
JWT_SECRET=your_secret_here
DB_URL=your_database_connection_string (optional)
```

3. Start the app

```powershell
npm start
# or
node src/server.js
```

By default the server listens on the `PORT` env variable or 3000.

## API endpoints

Base URL (local): http://localhost:3000

Root
- GET / — Welcome message

Auth
- POST /auth/signup
  - body: { name, email, password } (password minimum 10 characters)
  - signs up a new customer (stores hashed password)

- POST /auth/login
  - body: { email, password }
  - returns: { success: true, token } when credentials are valid

Customers
- GET /customers — returns all customers
- POST /customers/add
  - body: { name, phone, email }

Menu
- GET /menu — returns menu items
- POST /menu/add
  - body: { name, price }
- PUT /menu/:id
  - body: { name?, price? }
- DELETE /menu/:id

Orders
- GET /orders — returns all orders
- GET /orders/:id — view single order
- POST /orders/add
  - body: { customerId }
- PUT /orders/update-status/:id
  - body: { status }
  - allowed statuses: "Order Placed", "Order Preparing", "Order Delivered", "Order Cancelled"
- PUT /orders/update-order/:id
  - body: { menuItemId } (pushes menuItemId into the order's items array)

NOTE: All endpoints accept JSON input. Validation is handled with express-validator and returns 400 with details for invalid requests.

## Data storage

By default the app uses an in-memory data store located at `src/Database/memory.js` (exports arrays: `menu`, `customers`, `orders`).
For a production database, set `DB_URL` and implement real connection logic in `src/Database/connection.js`.

## Environment variables

- PORT — port the server listens on (default 3000)
- JWT_SECRET — required for signing tokens used by the auth system
- DB_URL — optional connection string if you add a real DB

## Scripts

- `npm start` — run `node src/server.js`
- `npm test` — placeholder, currently echoing an error

## Development notes

- Logging middleware is `src/middleware/logger.js` (prints method + URL).
- Error handling flow: `404` handler -> `src/middleware/errorHandler.js`.
- The controllers validate input using `express-validator` and rely on `src/Database/memory.js` when no DB is configured.

## Examples (curl)

Signup:
```bash
curl -X POST http://localhost:3000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","email":"alice@example.com","password":"longpassword"}'
```

Login:
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"alice@example.com","password":"longpassword"}'
```

Add menu item:
```bash
curl -X POST http://localhost:3000/menu/add \
  -H "Content-Type: application/json" \
  -d '{"name":"Burger","price":6.95}'
```

Create order:
```bash
curl -X POST http://localhost:3000/orders/add \
  -H "Content-Type: application/json" \
  -d '{"customerId":1}'
```

## License & Author

Author: khalandar

License: ISC

---

If you’d like, I can add examples for authenticated requests (how to attach the Authorization header), or expand the README with Postman collection export or tests.
