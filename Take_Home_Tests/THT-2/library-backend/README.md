# Library Management Backend API

Clean architecture Node.js + Express backend with:

- JWT authentication
- bcrypt password hashing
- role-based access control
- Winston logging
- Helmet security headers
- input validation with express-validator
- book, user, transaction, and report modules
- file-backed JSON storage for easy local running

## Demo credentials

### Librarian
- Email: `librarian@library.com`
- Password: `Admin@123`

### Student
- Email: `student1@library.com`
- Password: `Student@123`

## Install and run

```powershell
npm install
npm run dev
```

## Base URL

`http://localhost:5000`

## Health check

`GET /api/health`

## Auth

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

Example register body:

```json
{
  "name": "New Student",
  "email": "new@student.com",
  "password": "Password@123",
  "role": "student"
}
```

Example login body:

```json
{
  "email": "librarian@library.com",
  "password": "Admin@123"
}
```

## Books

Protected by JWT. Create/update/delete are librarian-only.

- `GET /api/books`
- `GET /api/books/search?q=code`
- `GET /api/books/:id`
- `POST /api/books`
- `PUT /api/books/:id`
- `DELETE /api/books/:id`

Example book body:

```json
{
  "title": "Refactoring",
  "author": "Martin Fowler",
  "isbn": "9780134757599",
  "category": "Programming",
  "totalCopies": 5,
  "shelf": "A3",
  "description": "Improving the design of existing code.",
  "publishedYear": "2018"
}
```

## Users

Librarian-only management, plus `GET /api/users/me` for the current authenticated user.

- `GET /api/users`
- `POST /api/users`
- `GET /api/users/:id`
- `PUT /api/users/:id`
- `DELETE /api/users/:id`
- `GET /api/users/me`

## Transactions

Librarian-only.

- `GET /api/transactions`
- `POST /api/transactions/issue`
- `POST /api/transactions/renew`
- `POST /api/transactions/return`

Issue body:

```json
{
  "userId": "22222222-2222-4222-8222-222222222222",
  "bookId": "book-2",
  "notes": "Issued for project work"
}
```

Renew body:

```json
{
  "transactionId": "tx-1"
}
```

Return body:

```json
{
  "transactionId": "tx-1"
}
```

## Reports

Librarian-only.

- `GET /api/reports/overdue-books`
- `GET /api/reports/popular-books`
- `GET /api/reports/inventory-summary`
- `GET /api/reports/user-history/:userId`

## Thunder Client flow

1. Call `POST /api/auth/login`
2. Copy the `token`
3. Add header:
   - `Authorization: Bearer <token>`
4. Test protected routes

Example header in Thunder Client:

```text
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```
