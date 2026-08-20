# Task Management System

A Task Management System built using Node.js, Express.js, MongoDB, and Angular.

The system allows users to register, login, and manage their tasks securely.

---

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt
- Postman
- Angular

---

# Backend

## Authentication

The Authentication module is responsible for:

- User Registration
- User Login
- Password Hashing
- Password Verification
- JWT Token Generation
- JWT Authentication Middleware

---

## Authentication APIs

### Register

**POST**

```text
/auth/register
```

Request Body:

```json
{
    "name": "Mohammed",
    "email": "mohammed@gmail.com",
    "password": "123456",
    "age": 22
}
```

---

### Login

**POST**

```text
/auth/login
```

Request Body:

```json
{
    "email": "mohammed@gmail.com",
    "password": "123456"
}
```

The server returns a JWT token after successful login.

---

# Password Security

Passwords are not stored as plain text.

The password is hashed using bcrypt before being saved in MongoDB.

```js
bcrypt.hash(password, 10)
```

During login, the entered password is compared with the hashed password using:

```js
bcrypt.compare(password, hashedPassword)
```

---

# JWT Authentication

After successful registration or login, the server generates a JWT token.

The token is used to access protected routes.

Example:

```text
Authorization: Bearer YOUR_TOKEN
```

The authentication middleware:

1. Checks the Authorization header.
2. Gets the JWT token.
3. Verifies the token.
4. Gets the user information from the token.
5. Allows the request to continue if the token is valid.
6. Rejects the request if the token is missing, invalid, or expired.

---

# User Model

The User model contains:

| Field | Type | Required |
|---|---|---|
| name | String | Yes |
| email | String | Yes |
| password | String | Yes |
| age | Number | No |

---

# Project Structure

```text
Task-Management-System/
│
├── backend/
│   │
│   ├── controllers/
│   │   └── auth.controller.js
│   │
│   ├── middlewares/
│   │   └── verifyToken.middleware.js
│   │
│   ├── models/
│   │   └── user.model.js
│   │
│   ├── routes/
│   │   └── auth.route.js
│   │
│   ├── config.env
│   ├── index.js
│   ├── package.json
│   └── package-lock.json
│
├── .gitignore
└── README.md
```

---

# Testing

The Authentication APIs were tested using Postman.

Tested:

- Register User
- Login User
- Password Hashing
- Password Comparison
- JWT Generation
- JWT Verification
- Protected Routes
- Invalid Token Handling
- Missing Token Handling

---

# Environment Variables

Create a `config.env` file inside the backend folder:

```env
PORT=3000
MONGO_URL=YOUR_MONGODB_CONNECTION_STRING
secret_key=YOUR_SECRET_KEY
```

Do not upload `config.env` to GitHub because it contains sensitive information.

---

# Installation

Clone the project:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Go to the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Run the server:

```bash
npm run dev
```

The server will run on:

```text
http://localhost:3000
```

---

# Team Project

## 1. Authentication

- Register
- Login
- JWT Authentication
- Password Hashing
- Authentication Middleware

## 2. User Profile

- Get Profile
- Update Profile
- Validation

## 3. Task Management

- Create Task
- Get Tasks
- Update Task
- Delete Task

## 4. Search & Filter

- Search by Title
- Filter by Status
- Pagination
- File Upload

## 5. Angular Frontend

- Login
- Register
- Dashboard
- Profile

## 6. Frontend Integration

- Task List
- Task Form
- Search
- Filter
- Upload File
- API Integration
- Testing
- Bug Fixing

---

# Author

Authentication Backend developed as part of the Task Management System team project.