# AAU Campus Lost & Found

The official lost and found platform for Addis Ababa University — 4 Kilo Campus.

## Project Structure

```
campus-lost-found/
├── client/          # React + Vite + Tailwind frontend
├── server/          # Node.js + Express + Prisma backend
└── README.md
```

## Tech Stack

| Layer        | Technology                              |
|--------------|-----------------------------------------|
| Frontend     | React 18, Vite, Tailwind CSS, Motion    |
| Backend      | Node.js, Express                        |
| Database     | PostgreSQL, Prisma ORM                  |
| Auth         | JWT (HTTP-only cookies), Argon2         |
| Email        | Nodemailer                              |
| Validation   | Zod                                     |

## Getting Started

### 1. Set up the database

Create a PostgreSQL database named `aau_lost_found`:

```sql
CREATE DATABASE aau_lost_found;
```

### 2. Configure the server

```bash
cd server
cp .env.example .env
# Edit .env with your database credentials and SMTP settings
npm install
npm run db:push      # Push the schema to your database
npm run db:generate  # Generate Prisma client
npm run dev          # Start the API server on port 5000
```

### 3. Start the client

```bash
cd client
npm install
npm run dev          # Start the React app on port 5173
```

Open **http://localhost:5173** in your browser.

## API Endpoints

### Auth
| Method | Endpoint                     | Description              |
|--------|------------------------------|--------------------------|
| POST   | `/api/auth/register`         | Register new user        |
| GET    | `/api/auth/verify-email`     | Verify email token       |
| POST   | `/api/auth/login`            | Login                    |
| POST   | `/api/auth/logout`           | Logout                   |
| POST   | `/api/auth/refresh`          | Refresh tokens           |
| POST   | `/api/auth/forgot-password`  | Request reset link       |
| POST   | `/api/auth/reset-password`   | Reset password           |
| GET    | `/api/auth/me`               | Get current user         |

### Items
| Method | Endpoint               | Description            |
|--------|------------------------|------------------------|
| GET    | `/api/items`           | Browse items (public)  |
| GET    | `/api/items/stats`     | Home page stats        |
| GET    | `/api/items/my`        | My reports (auth)      |
| GET    | `/api/items/:id`       | Item detail            |
| POST   | `/api/items`           | Create report (auth)   |
| PATCH  | `/api/items/:id`       | Update report (auth)   |
| DELETE | `/api/items/:id`       | Delete report (auth)   |
| PATCH  | `/api/items/:id/resolve` | Mark resolved (auth) |

### Claims
| Method | Endpoint                       | Description          |
|--------|--------------------------------|----------------------|
| POST   | `/api/claims/items/:itemId`    | Submit claim (auth)  |
| GET    | `/api/claims/items/:itemId`    | Item's claims (auth) |
| PATCH  | `/api/claims/:claimId/status`  | Approve/reject       |
| GET    | `/api/claims/my`               | My claims (auth)     |

### Users
| Method | Endpoint               | Description          |
|--------|------------------------|----------------------|
| GET    | `/api/users/profile`   | Get profile          |
| PATCH  | `/api/users/profile`   | Update profile       |
| POST   | `/api/users/change-password` | Change password  |

## Environment Variables

See `server/.env.example` for all required variables.
