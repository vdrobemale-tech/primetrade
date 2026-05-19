# Primetrade - REST API with Authentication & Role-Based Access

A scalable REST API built with Node.js, Express, MongoDB, and JWT authentication, with a React frontend.

## Tech Stack

**Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT, Bcrypt.js  
**Frontend:** React.js, Axios, React Router DOM  
**Docs:** Swagger UI  

## Project Structure

```
primetrade/
├── backend/
│   ├── src/
│   │   ├── config/        # DB & Swagger config
│   │   ├── controllers/   # Auth, Task, Admin
│   │   ├── middleware/    # JWT auth, error handler, validators
│   │   ├── models/        # User, Task schemas
│   │   ├── routes/        # API routes v1
│   │   ├── utils/         # JWT token generator
│   │   └── server.js
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── public/
    └── src/
        ├── components/    # PrivateRoute
        ├── pages/         # Login, Register, Dashboard, AdminPanel
        ├── utils/         # API calls, AuthContext
        ├── App.js
        └── App.css
```

## Getting Started

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Add your MONGO_URI and JWT_SECRET in .env
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

## Environment Variables

```env
PORT=5000
MONGO_URI=mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
NODE_ENV=development
```

## API Endpoints

### Auth
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | /api/v1/auth/register | Register user | Public |
| POST | /api/v1/auth/login | Login user | Public |
| GET | /api/v1/auth/me | Get logged in user | Private |

### Tasks
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | /api/v1/tasks | Get all tasks | Private |
| POST | /api/v1/tasks | Create task | Private |
| PUT | /api/v1/tasks/:id | Update task | Private |
| DELETE | /api/v1/tasks/:id | Delete task | Private |

### Admin
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | /api/v1/admin/users | Get all users | Admin |
| DELETE | /api/v1/admin/users/:id | Delete user | Admin |
| GET | /api/v1/admin/tasks | Get all tasks | Admin |

## Features

- JWT Authentication with secure token handling
- Role-based access control (user vs admin)
- Password hashing with Bcrypt
- Input validation & sanitization
- Global error handling
- API versioning (/api/v1/)
- Swagger API documentation at /api-docs
- Scalable project structure

## Scalability Note

This project is structured for scalability:
- **Modular architecture** — each feature is isolated (controllers, routes, models)
- **Middleware pattern** — easy to add caching (Redis), rate limiting, logging
- **MongoDB** — horizontally scalable database
- **JWT stateless auth** — supports microservices & load balancing
- **Docker ready** — can be containerized easily

## API Documentation

Swagger UI available at: `http://localhost:5000/api-docs`