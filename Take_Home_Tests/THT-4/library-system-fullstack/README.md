# Library System Fullstack

## Setup

1. Copy env files:
   - `server/.env.example` → `server/.env`
   - `client/.env.example` → `client/.env`

2. Install dependencies from the root:
   ```powershell
   npm install
   ```

3. Run both apps:
   ```powershell
   npm run dev
   ```

## Main routes

- Auth: `/api/auth/register`, `/api/auth/login`, `/api/auth/refresh`, `/api/auth/logout`, `/api/auth/me`
- Books: `/api/books`
- Users: `/api/users`
- Transactions: `/api/transactions`, `/api/transactions/me`
- Reports: `/api/reports/overdue`, `/api/reports/popular`, `/api/reports/history/:userId`, `/api/reports/inventory`
