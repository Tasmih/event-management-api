# EventHive – Event Management API

## Project Description

EventHive is an Event Management API built using Node.js, Express.js, TypeScript and PostgreSQL.

This project allows users to register and log in as organizers or attendees. Organizers can create, update and delete events. Attendees can view events, book tickets and cancel their bookings.

The API also manages available seats and booking information.

## Technologies Used

- Node.js
- Express.js
- TypeScript
- PostgreSQL
- JWT Authentication
- Git and GitHub
- Postman

## Main Features

### Authentication
- User registration
- User login
- JWT-based authentication
- Role-based authorization

### Event Management
- Create a new event
- Get all events
- Get event details by ID
- Update an event
- Delete an event

### Booking Management
- Book tickets for an event
- View personal bookings
- Cancel a booking
- Automatically update available seats
- Calculate the total booking price
- Prevent users from booking their own events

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
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Tasmih/event-management-api.git
```

### 2. Go to the Project Folder

```bash
cd event-management-api
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

Add the database connection string, JWT secret and other required environment variables according to the project configuration.

### 5. Run the Project

Start the development server:

```bash
npm run dev
```

### 6. Build the Project

```bash
npm run build
```

### 7. Start the Project

```bash
npm start
```

## API Base URL

```text
http://localhost:5000/api/v1
```

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | /auth/signup | Register a user |
| POST | /auth/login | Log in a user |

### Events

| Method | Endpoint | Description |
|---|---|---|
| POST | /events | Create an event |
| GET | /events | Get all events |
| GET | /events/:id | Get event by ID |
| PATCH | /events/:id | Update an event |
| DELETE | /events/:id | Delete an event |

### Bookings

| Method | Endpoint | Description |
|---|---|---|
| POST | /bookings | Create a booking |
| GET | /bookings | Get user bookings |
| PATCH | /bookings/:id/cancel | Cancel a booking |

## Authentication

Protected routes require a valid JWT access token.

Add the token in the Authorization header:

```text
Authorization: Bearer YOUR_TOKEN
```

Organizers can manage their own events, while attendees can book and manage their bookings.

## Testing

The API endpoints were tested using Postman.

Testing includes:
- Successful requests
- Invalid input validation
- Authentication errors
- Authorization errors
- Event and booking operations
- Booking cancellation
- Available seat updates

## Author

**Tasmih**

GitHub: https://github.com/Tasmih/event-management-api
