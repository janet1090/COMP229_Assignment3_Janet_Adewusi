# COMP229 Assignment 3 – Full-Stack Portfolio Application

**Student:** Adetoun Janet Adewusi  
**Institution:** Centennial College  
**Course:** COMP229 – Web Application Development

## Project Overview

This project extends my existing portfolio website into a full-stack MERN application by integrating React frontend components with backend REST APIs and MongoDB Atlas.

## Features

- User registration and sign-in
- JWT authentication and protected REST APIs
- Administrator and regular user authorization
- CRUD operations for projects, qualifications, contacts and users
- React forms and state management
- MongoDB database persistence
- Responsive portfolio interface

## Technologies Used

- React.js
- Vite
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JSON Web Token (JWT)
- JavaScript, HTML and CSS
- Thunder Client

## Installation and Setup

### Backend

1. Open a terminal in the `backend` folder.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Configure your MongoDB connection string and JWT secret.
5. Run `node server.js`.

The backend runs at http://localhost:3000.

### Frontend

1. Open another terminal in the `frontend` folder.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open the local URL displayed by Vite.

## User Roles

**Administrator:** Can create, view, update and delete portfolio records and manage registered users.

**Regular User:** Can register, sign in and view portfolio records without modifying them.

Administrator roles are configured directly in MongoDB.

## Testing

- REST API testing using Thunder Client
- JWT authentication testing
- CRUD functionality testing
- Role-based authorization testing
- MongoDB persistence verification
- Successful Vite production build
- Successful ESLint verification

## Security

Private environment variables are excluded from version control. The `.env.example` file provides configuration placeholders.

The frontend and backend production dependency audits reported zero known vulnerabilities. Two moderate development dependency vulnerabilities remain associated with Nodemon.

## Author

Adetoun Janet Adewusi

GitHub: https://github.com/janet1090