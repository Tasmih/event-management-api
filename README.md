# Event Management API

## About the Project

This project is an Event Management API developed using Node.js, Express.js, TypeScript and PostgreSQL.

Users can register as organizers or attendees and log in to their accounts. Organizers can create and manage events, while attendees can browse events, book tickets and cancel their bookings.

The system also keeps track of available seats and booking details.

## Technologies Used

- Node.js
- Express.js
- TypeScript
- Express.js
- PostgreSQL
- JWT
- Bcrypt
- Postman
- Git and GitHub

## Features

### User Authentication
- Register a new account
- Log in with email and password
- Password hashing using bcrypt
- JWT authentication
- Role-based access control

### Event Management
- Create events as an organizer
- View all available events
- View details of a specific event
- Update event information
- Delete events

### Booking Management
- Book tickets for an event
- View personal booking history
- Cancel a booking
- Update available seats after booking or cancellation
- Calculate the total ticket price
- Prevent organizers from booking their own events

## Project Structure

```text
event-management-api/
│
├── src/
│   ├── config/
│   │   ├── db.ts
│   │   └── schema.sql
│   │
│   ├── middleware/
│   │
│   ├── modules/
│   │   ├── auth/
│   │   ├── booking/
│   │   └── event/
│   │
│   ├── types/
│   │
│   ├── utils/
│   │   └── app-error.ts
│   │
│   ├── app.ts
│   └── server.ts
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Tasmih/event-management-api.git
```

### 2. Open the Project Folder

```bash
cd event-management-api
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Set Up Environment Variables

Create a `.env` file in the root directory.

You can use `.env.example` as a reference and add your own database connection URL and JWT secret.

Make sure to use your actual database credentials.

### 5. Run the Development Server

```bash
npm run dev
```

### 6. Build the Project

```bash
npm run build
```

### 7. Start the Server

After building the project, run:

```bash
npm start
```

## API Endpoints

Base URL:

```text
http://localhost:5000/api/v1
```

### Authentication Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | /auth/signup | Register a new user |
| POST | /auth/login | Log in to an account |

### Event Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | /events | Create an event |
| GET | /events | Get all events |
| GET | /events/:id | Get event details |
| PATCH | /events/:id | Update an event |
| DELETE | /events/:id | Delete an event |

### Booking Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | /bookings | Book tickets |
| GET | /bookings | View personal bookings |
| PATCH | /bookings/:id/cancel | Cancel a booking |

## Authentication

Some API routes require authentication.

After logging in, copy the JWT token and add it to the Authorization header in Postman.

Use the following format:

```text
Authorization: Bearer YOUR_TOKEN
```

Different user roles have different permissions. Organizers can manage their events, while attendees can book and manage their bookings.

## Testing

I used Postman to test the API endpoints.

The tests include:

- User registration and login
- Creating and retrieving events
- Updating and deleting events
- Booking tickets
- Viewing personal bookings
- Cancelling bookings
- Checking available seats
- Testing invalid requests and authentication errors

## Author

**Tasmih**

GitHub: https://github.com/Tasmih/event-management-api
