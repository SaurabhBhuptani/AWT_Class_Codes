# Library Mongo Clean Backend

A ready-to-run Node.js + Express + MongoDB backend using clean architecture.

## Features
- JWT auth with register/login
- BCrypt password hashing
- Role-based access control
- Book CRUD + search
- User management
- Issue / renew / return transactions
- Reports: overdue books, popular books, user history, inventory summary
- Winston logging
- Helmet and CORS enabled

## Setup
1. Copy `.env.example` to `.env`
2. Set `MONGO_URI` and `JWT_SECRET`
3. Install dependencies:
   ```powershell
   npm install
   ```
4. Start the server:
   ```powershell
   npm run dev
   ```

## Main routes
- `GET /api/health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/books`
- `POST /api/books`
- `PUT /api/books/:id`
- `DELETE /api/books/:id`
- `GET /api/users`
- `GET /api/users/me`
- `PUT /api/users/:id`
- `DELETE /api/users/:id`
- `POST /api/transactions/issue`
- `POST /api/transactions/renew`
- `POST /api/transactions/return`
- `GET /api/transactions`
- `GET /api/reports/overdue`
- `GET /api/reports/popular-books`
- `GET /api/reports/user-history/:userId`
- `GET /api/reports/inventory`

## Thunder Client quick test
1. `POST /api/auth/register`
2. Copy token from response
3. Add header `Authorization: Bearer <token>`
4. Use librarian role for book/user/report routes

## Notes
- Register a librarian account first if you want to test privileged routes.
- MongoDB can be local or Atlas.
