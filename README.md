# Library Management System Backend

A RESTful API for managing books, users, and borrowing transactions in a library, built with Node.js, Express, MongoDB, Mongoose, Joi, Bcrypt, and JWT.

## Features
- User registration and login (JWT auth)
- Role-based access control (admin/member)
- CRUD for books (admin only for create, update, delete)
- Borrow and return books (members)
- View own transactions (members)
- Admin can view all transactions with filters and pagination
- Advanced book search with pagination
- Input validation and sanitization
- Rate limiting on login

## Setup

1. **Clone the repo**
   ```bash
   git clone <your-repo-url>
   cd LMS
   ```
2. **Install dependencies**
   ```bash
   npm install
   ```
3. **Configure environment variables**
   - Copy `.env.example` to `.env` and fill in your MongoDB URI and JWT secret.
   ```bash
   cp .env.example .env
   ```
4. **Run the server**
   ```bash
   npm run dev
   # or
   npm start
   ```

## API Endpoints

### User
- `POST /api/users/register` — Register a new user (email, password, name, role)
- `POST /api/users/login` — Login and receive JWT
- `GET /api/users/profile` — Get current user profile (JWT required)

### Books
- `POST /api/books` — Add a book (admin only)
- `GET /api/books` — List all books (JWT required, optional `sortBy=title|publishedYear`)
- `PUT /api/books/:id` — Update a book (admin only)
- `DELETE /api/books/:id` — Delete a book (admin only)
- `GET /api/books/search` — Advanced search (`q`, `title`, `author`, `page`, `limit`)

### Transactions
- `POST /api/transactions/borrow` — Borrow a book (JWT required)
- `PUT /api/transactions/return/:id` — Return a book (only borrower or admin)
- `GET /api/transactions/user` — List your transactions
- `GET /api/transactions/all` — Admin: list all transactions (filters: `status`, `sortBy`, `order`, `page`, `limit`)

## Bonus Features
- Role-based access control for all sensitive endpoints
- Rate limiting on login to prevent brute-force
- Admin transaction history with filters and pagination
- Advanced book search

## Notes
- All endpoints (except register/login) require JWT in `Authorization: Bearer <token>` header.
- Passwords are hashed with Bcrypt.
- All input is validated with Joi and sanitized.
- Proper error handling and HTTP status codes.

## Testing
- Use Postman or curl to test endpoints.
- Example requests are provided in the API documentation above.

## License
MIT
