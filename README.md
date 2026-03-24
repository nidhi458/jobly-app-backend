# Jobly Backend

This repository contains the backend for the Jobly Job Application Platform. It provides REST APIs for authentication, job management, and job applications.

---

## Live API
https://jobly-0g1m.onrender.com/api

---

## Frontend Application
https://jobly-hub.netlify.app

---

## Features

### Authentication
- User signup and login
- JWT-based authentication
- Role-based access (Admin/User)

### Jobs
- Create jobs (Admin only)
- Update jobs (Admin only)
- Delete jobs (Admin only)
- Get all jobs

### Applications
- Apply to jobs
- View user applications
- Withdraw application

---

## Tech Stack
- Node.js
- Express.js
- MongoDB (Mongoose)
- JSON Web Tokens (JWT)

---

## API Endpoints

### Auth
- POST `/api/auth/signup`
- POST `/api/auth/login`

### Jobs
- GET `/api/jobs`
- POST `/api/jobs` (Admin)
- PUT `/api/jobs/:id` (Admin)
- DELETE `/api/jobs/:id` (Admin)

### Applications
- POST `/api/jobs/:id/apply`
- GET `/api/applications`
- DELETE `/api/jobs/:id/apply`

---

## Setup Instructions

### 1. Clone the repository
bash
git clone https://github.com/YOUR_USERNAME/job-app-backend
cd job-app-backend

### 2. Install dependencies
npm install

### 3. Configure environment variables
Create a .env file in the root directory:

MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000

### 4. Run the server
node index.js

### Deployment

The backend is deployed on Render.

### Notes
Ensure MongoDB is properly connected
Use a strong JWT secret in production
Protected routes require a valid token in headers: Authorization: Bearer <token>
Render free tier may cause initial delay (cold start)

### Author 
Nidhi D B

