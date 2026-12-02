# 🎟️ EventHive – Event & Ticket Booking Platform

A scalable and secure RESTful backend API for managing community events, ticket reservations, and seat availability.

Built with **Node.js, TypeScript, Express.js, and PostgreSQL**, following a modular layered architecture with JWT authentication, role-based authorization, and centralized error handling.

## 🚀 Live Deployment

| Resource | URL |
|---|---|
| Live API | https://event-and-ticket-booking-platform-6.vercel.app |
| API Base URL | `https://event-and-ticket-booking-platform-6.vercel.app/api/v1` |
| GitHub Repository | https://github.com/MAHFUZh129/eventHive-server |
| Interview Video | https://drive.google.com/drive/folders/12Goq139iDlwaO-gv9L6muqEIWTgFyD3t?usp=drive_link |

## ✨ Features

### Authentication & Authorization
- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Role-based access control (RBAC).
- Support for `attendee` and `organizer` roles.
- Protected routes using authentication middleware.

### Event Management
- Create events (organizer only).
- Retrieve all events.
- Search events by title and description.
- Retrieve event details with organizer information.
- Update event information.
- Delete events with booking validation.
- Automatic seat availability management.

### Ticket Booking
- Book tickets for available events.
- Automatic ticket price calculation.
- Validate available seats before booking.
- Prevent organizers from booking their own events.
- View personal booking history.
- Cancel bookings and restore available seats.
- Prevent cancellation after an event has started.

### Security & Error Handling
- Parameterized SQL queries to prevent SQL injection.
- Centralized error-handling middleware.
- Custom `AppError` class.
- Request validation.
- Secure environment variable configuration.
- Database constraints for data integrity.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| TypeScript | Type safety and maintainability |
| Express.js 5 | REST API framework |
| PostgreSQL | Relational database |
| pg (Pool) | Database connection management |
| bcrypt | Password hashing |
| jsonwebtoken | JWT authentication |
| Zod | Request validation |
| tsup | TypeScript bundling |
| dotenv | Environment configuration |
| Bun | Package management and development |

## 📂 Project Architecture

The project follows a feature-based modular and layered architecture.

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

**Architecture Flow:**

`Route → Controller → Service → Database`

Each module manages its own responsibilities, keeping the application organized, maintainable, and scalable.

## ⚙️ Installation & Setup

### Prerequisites

Make sure you have installed:

- Node.js (22.x or 24.x)
- Bun or npm
- PostgreSQL database
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/MAHFUZh129/eventHive-server.git
```

### 2. Navigate to the Project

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

Create a `.env` file in the project root.

```env
PORT=5000

DATABASE_URL=your_postgresql_connection_string

JWT_SECRET=your_jwt_secret_key

JWT_EXPIRES_IN=1d
```

### 5. Run the Development Server

```bash
bun run dev
```

### 6. Build for Production

```bash
bun run build
```

### 7. Start the Production Server

```bash
bun run start
```

> Note: The commands above assume the corresponding scripts are configured in `package.json`.

## 🔑 Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Application server port |
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_SECRET` | Secret key used for JWT signing and verification |
| `JWT_EXPIRES_IN` | JWT expiration duration |

**Important:** Never commit your `.env` file or expose database credentials and JWT secrets publicly.

## 👥 User Roles

| Role | Permissions |
|---|---|
| `attendee` | Register, login, browse events, book tickets, view booking history, cancel own bookings |
| `organizer` | All attendee permissions except booking own events; create, update, and delete own events |

## 🌐 API Documentation

**Base URL:**

```text
/api/v1
```

### Authentication

Authentication endpoints are publicly accessible.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/signup` | Register a new user |
| POST | `/auth/login` | Authenticate user and generate JWT |

#### 1. User Registration

**Endpoint:** `POST /api/v1/auth/signup`

**Request Body:**

```json
{
  "name": "mithila mim",
  "email": "mithila.mim@example.com",
  "password": "securePassword123",
  "role": "organizer"
}
```

- `role` is optional and defaults to `attendee`.
- Accepted roles: `attendee`, `organizer`.

**Success:** `201 Created`

#### 2. User Login

**Endpoint:** `POST /api/v1/auth/login`

**Request Body:**

```json
{
  "email": "sarah@example.com",
  "password": "securePassword123"
}
```

**Success:** `200 OK`

Returns a JWT token and authenticated user information.

---

### Events

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/events` | Organizer | Create an event |
| GET | `/events` | Public | Retrieve all events |
| GET | `/events/:id` | Public | Retrieve a single event |
| PATCH | `/events/:id` | Event owner | Update an event |
| DELETE | `/events/:id` | Event owner | Delete an event |

#### 3. Create Event

**Endpoint:** `POST /api/v1/events`

**Access:** Organizer only.

**Headers:**

```text
Authorization: Bearer <JWT_TOKEN>
```

**Request Body:**

```json
{
  "title": "TypeScript Advanced Architecture",
  "description": "Deep dive into enterprise TypeScript patterns.",
  "category": "tech",
  "date": "2026-12-10T10:00:00.000Z",
  "location": "Dhaka Tech Hub",
  "total_seats": 50,
  "price": 1500.00
}
```

**Success:** `201 Created`

The organizer ID is extracted from the authenticated user, and available seats are initialized to the total seat count.

#### 4. Get All Events

**Endpoint:** `GET /api/v1/events`

**Access:** Public.

Optional search:

```http
GET /api/v1/events?search=TypeScript
```

- Supports case-insensitive partial matching.
- Searches event titles and descriptions.
- Returns newest events first.
- Returns an empty array when no events are found.

**Success:** `200 OK`

#### 5. Get Single Event

**Endpoint:** `GET /api/v1/events/:id`

**Access:** Public.

Example:

```http
GET /api/v1/events/1
```

Returns event information, including organizer details.

**Success:** `200 OK`

#### 6. Update Event

**Endpoint:** `PATCH /api/v1/events/:id`

**Access:** Organizer who created the event.

**Request Body:**

```json
{
  "title": "TypeScript Masterclass",
  "total_seats": 60
}
```

- Supports partial updates.
- At least one valid field is required.
- Recalculates available seats when `total_seats` changes.
- Prevents total seats from becoming lower than tickets already sold.
- Price changes affect future bookings only.

**Success:** `200 OK`

#### 7. Delete Event

**Endpoint:** `DELETE /api/v1/events/:id`

**Access:** Event owner only.

**Business Rules:**

- Events with confirmed bookings cannot be deleted.
- Events without confirmed bookings can be deleted.
- Remaining cancelled bookings are removed through cascade deletion.

**Success:** `200 OK`

---

### Bookings

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/bookings` | Authenticated users | Book event tickets |
| GET | `/bookings` | Authenticated users | Retrieve own bookings |
| PATCH | `/bookings/:id/cancel` | Booking owner | Cancel a booking |

#### 8. Book Event Tickets

**Endpoint:** `POST /api/v1/bookings`

**Access:** Attendee or organizer.

**Request Body:**

```json
{
  "event_id": 1,
  "tickets_booked": 2
}
```

**Business Rules:**

- Validates event existence.
- Prevents organizers from booking their own events.
- Prevents booking for past events.
- Checks available seat capacity.
- Automatically calculates total price.
- Decreases available seats.
- Creates a booking with `confirmed` status.

**Success:** `201 Created`

#### 9. Get User Bookings

**Endpoint:** `GET /api/v1/bookings`

**Access:** Any authenticated user.

- Returns only the authenticated user's bookings.
- Includes related event information.
- Orders bookings by newest first.
- Returns an empty array when no bookings exist.

**Success:** `200 OK`

#### 10. Cancel Booking

**Endpoint:** `PATCH /api/v1/bookings/:id/cancel`

**Access:** Booking owner only.

**Business Rules:**

- Validates booking existence and ownership.
- Prevents cancelling an already cancelled booking.
- Prevents cancellation after the event has started.
- Changes booking status to `cancelled`.
- Restores the booked tickets to event availability.

**Success:** `200 OK`

---

## 🔒 Authentication Header

All protected endpoints require a valid JWT token.

```http
Authorization: Bearer <JWT_TOKEN>
```

The API also supports:

```http
Authorization: <JWT_TOKEN>
```

### JWT Payload

```json
{
  "id": 1,
  "role": "organizer"
}
```

## ⚠️ HTTP Status Codes

| Status Code | Description |
|---|---|
| `200` | Successful operation |
| `201` | Resource successfully created |
| `400` | Invalid input or business rule violation |
| `401` | Missing or invalid authentication token |
| `403` | Insufficient permissions |
| `404` | Requested resource not found |
| `409` | Duplicate resource or conflicting state |
| `500` | Internal server error |

### Standard Success Response

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {}
}
```

### Standard Error Response

```json
{
  "success": false,
  "message": "Validation Error",
  "errors": [
    {
      "field": "tickets_booked",
      "message": "Must be at least 1"
    }
  ]
}
```

## 🗄️ Database Schema

The application uses three relational database tables.

| Table | Description |
|---|---|
| `users` | Stores user accounts, credentials, and roles |
| `events` | Stores event information, pricing, and seat availability |
| `bookings` | Stores ticket reservations, pricing, and booking status |

### Relationships

- One user can organize multiple events.
- One user can create multiple bookings.
- One event can have multiple bookings.
- Foreign keys maintain relational integrity.

Database constraints include:

- Primary keys
- Foreign keys
- Unique email addresses
- NOT NULL constraints
- CHECK constraints
- Automatic timestamps

## 🛡️ Security Practices

- Passwords are hashed using bcrypt.
- JWT tokens are used for authentication.
- Role-based authorization protects restricted endpoints.
- Parameterized SQL queries prevent SQL injection.
- Sensitive information is stored in environment variables.
- Centralized error handling prevents exposing internal errors.
- User passwords are never included in API responses.
- Resource ownership is verified before modification or deletion.

## 🎤 Technical Interview Video

**Interview Questions:** 

1. JWT Authentication Flow
2. Role-Based Authorization
3. SQL Injection & Parameterized Queries
4. Database Connection Pooling
5. Centralized Error Handling

**Video Link:** `YOUR_PUBLIC_VIDEO_URL`

## 🚀 Deployment

The backend is deployed using **Vercel**, with PostgreSQL hosted on a supported cloud database provider.

Deployment configuration includes:

- Production build using tsup.
- Environment variable configuration.
- PostgreSQL database connection.
- Production API deployment.

## 👨‍💻 Author

**Mahfuz Hossain**

Backend Developer

- GitHub: https://github.com/MAHFUZh129
<!-- - LinkedIn: [Your LinkedIn Profile](YOUR_LINKEDIN_PROFILE_URL) -->

---

<p align="center">
  <b>EventHive – Making Event Management and Ticket Booking Simpler.</b>
</p>

<p align="center">
  Built with ❤️ using Node.js, TypeScript, Express.js, and PostgreSQL.
</p>
