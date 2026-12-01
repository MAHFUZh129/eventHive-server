# 🎟️ Event & Ticket Booking Platform

A scalable RESTful backend API for managing events, ticket bookings, users, and seat availability.

Built with **Node.js, TypeScript, Express.js, and PostgreSQL**, following a modular architecture with secure authentication, role-based authorization, and structured error handling.

---

## 🚀 Live Demo

| Resource | Link |
|---|---|
| 🌐 Live API | [Event & Ticket Booking Platform](https://event-and-ticket-booking-platform.vercel.app) |
| 💻 GitHub Repository | Add your repository URL |
| 👨‍💻 Developer | Mahfuz |

---

## ✨ Key Features

### 🔐 Authentication & Authorization
- User registration and login.
- Secure password hashing with bcryptjs.
- JWT-based authentication.
- Role-based access control.
- Protected API endpoints.

### 🎫 Event Management
- Create and manage events.
- Retrieve all available events.
- Search and filter events.
- View detailed event information.
- Update and delete events.
- Organizer ownership verification.

### 🎟️ Booking Management
- Book tickets for available events.
- Validate event availability and seat limits.
- Automatically calculate booking prices.
- View personal booking history.
- Cancel existing bookings.
- Restore available seats after cancellation.

### 🛡️ Security & Reliability
- Centralized error handling.
- Parameterized SQL queries to prevent SQL injection.
- Authentication and authorization middleware.
- Resource ownership validation.
- Database transaction support for booking operations.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript Runtime |
| TypeScript | Type Safety |
| Express.js | REST API Framework |
| PostgreSQL | Relational Database |
| pg | PostgreSQL Client |
| bcryptjs | Password Hashing |
| jsonwebtoken | JWT Authentication |
| tsup | TypeScript Bundler |
| dotenv | Environment Configuration |
| Vercel | Deployment |

---

## 🏗️ Project Architecture

The project follows a **Modular Architecture**, separating routes, controllers, services, and interfaces to improve maintainability, scalability, and code organization.

```text
src/
├── app.ts
├── server.ts
│
├── config/
│   ├── db.ts
│   ├── env.ts
│   └── initDB.ts
│
├── middleware/
│   ├── auth.middleware.ts
│   └── error.middleware.ts
│
├── utils/
│   └── appError.ts
│
└── modules/
    ├── auth/
    │   ├── auth.route.ts
    │   ├── auth.controller.ts
    │   ├── auth.service.ts
    │   └── auth.interface.ts
    │
    ├── event/
    │   ├── event.route.ts
    │   ├── event.controller.ts
    │   ├── event.service.ts
    │   └── event.interface.ts
    │
    └── booking/
        ├── booking.route.ts
        ├── booking.controller.ts
        ├── booking.service.ts
        └── booking.interface.ts
```

### Architecture Responsibilities

| Layer | Responsibility |
|---|---|
| Routes | Define API endpoints |
| Controllers | Handle HTTP requests and responses |
| Services | Implement business logic |
| Interfaces | Define TypeScript data structures |
| Middleware | Handle authentication and errors |
| Config | Manage database and environment configuration |
| Utils | Provide reusable utility classes |

---

## ⚙️ Getting Started

Follow these steps to run the project locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- [Bun](https://bun.sh/) or npm
- PostgreSQL database
- Git

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project Directory

```bash
cd event-and-ticket-booking-platform
```

### 3. Install Dependencies

Using Bun:

```bash
bun install
```

Or using npm:

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
```

### 5. Run Development Server

```bash
bun run dev
```

### 6. Build for Production

```bash
bun run build
```

### 7. Start Production Server

```bash
bun run start
```

---

## 🔑 Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Server port |
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_SECRET` | Secret key for JWT |
| `JWT_EXPIRES_IN` | JWT expiration duration |

For reference, create a `.env.example` file:

```env
PORT=5000
DATABASE_URL=
JWT_SECRET=
JWT_EXPIRES_IN=7d
```

**Important:** Never commit your actual `.env` file or expose database credentials and JWT secrets.

---

## 📡 API Documentation

**Base URL**

```text
https://event-and-ticket-booking-platform.vercel.app/api/v1
```

### 🔐 Authentication Endpoints

| Method | Endpoint | Access |
|---|---|---|
| POST | `/auth/signup` | Public |
| POST | `/auth/login` | Public |

### 🎫 Event Endpoints

| Method | Endpoint | Access |
|---|---|---|
| POST | `/events` | Organizer |
| GET | `/events` | Public |
| GET | `/events/:id` | Public |
| PATCH | `/events/:id` | Event Owner |
| DELETE | `/events/:id` | Event Owner |

### 🎟️ Booking Endpoints

| Method | Endpoint | Access |
|---|---|---|
| POST | `/bookings` | Authenticated |
| GET | `/bookings` | Authenticated |
| PATCH | `/bookings/:id/cancel` | Booking Owner |

---

## 👥 User Roles & Permissions

### Attendee
- Browse available events.
- View event details.
- Book event tickets.
- View personal booking history.
- Cancel personal bookings.

### Organizer
- Create new events.
- Manage own events.
- Update event information.
- Delete eligible events.

---

## 📋 Business Rules

- Authentication is required for protected endpoints.
- Only organizers can create events.
- Organizers can update or delete only their own events.
- Organizers cannot book their own events.
- Users cannot book tickets for past events.
- Booking quantity cannot exceed available seats.
- Successful bookings decrease available seat capacity.
- Booking cancellation restores available seats.
- Users cannot cancel bookings owned by others.
- Events with confirmed bookings cannot be deleted.
- Event capacity cannot be reduced below the number of already booked tickets.

---

## 🔒 Authentication

Protected API endpoints require a valid JWT token.

Include the token in the request header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

The API also supports sending the token directly in the `Authorization` header if implemented in the authentication middleware.

---

## 👨‍💻 Author

**Mahfuz**

Backend Developer | TypeScript | Node.js | Express.js | PostgreSQL

- GitHub: Add your GitHub profile URL
- LinkedIn: Add your LinkedIn profile URL

---

## ⭐ Support

If you find this project useful, consider giving it a ⭐ on GitHub!

**Built by Mahfuz Hossain**