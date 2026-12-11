# Project Completed Tasks - CVSpark

## Backend (Server)
- [x] **User Authentication System**
    - [x] User registration with password hashing using `bcrypt`.
    - [x] User login with JWT (JSON Web Token) generation.
    - [x] Token-based authentication using HTTP-only cookies.
    - [x] User logout functionality with token blacklisting.
    - [x] Protected route middleware (`authUser`) to verify JWT and check against the blacklist.
    - [x] `getMe` endpoint to retrieve authenticated user information.
- [x] **Database Integration**
    - [x] MongoDB connection setup.
    - [x] User model definition (username, email, password, target_role).
    - [x] Token blacklist model definition for secure logout.
- [x] **API Structure**
    - [x] RESTful route definitions for authentication.
    - [x] Controller-based logic separation for cleaner code.
    - [x] Environment variable configuration for secrets (`JWT_SECRET`).

## Frontend (View)
- [x] **Authentication Pages**
    - [x] Login page implementation (`Login.jsx`).
    - [x] Register page implementation (`Register.jsx`).
    - [x] Register page styling (`Register.css`).
- [x] **Project Setup**
    - [x] React project structure initialization.
    - [x] Environment configuration (`.env`).

## Infrastructure
- [x] Basic project folder structure separating `server` and `View`.
- [x] Basic `.gitignore` and `.vscode` settings.
