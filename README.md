# NestJS To-Do List API

A beginner-friendly, modular, and secure RESTful backend for managing to-do lists, built with [NestJS](https://nestjs.com/), [TypeORM](https://typeorm.io/), and [SQLite](https://www.sqlite.org/). This project demonstrates best practices for scalable, testable, and maintainable backend development.

---

## **Features**
- **User registration and login** with JWT authentication
- **CRUD operations** for to-do items (Create, Read, Update, Delete)
- **Each user has their own to-do list** (data is private per user)
- **SQLite database** for easy setup (can switch to PostgreSQL later)
- **Modular code structure** for easy extension
- **Validation and error handling**

---

## **How It Works (High-Level)**
1. **Users register and log in** to get a JWT token.
2. **All to-do endpoints require authentication** (JWT token in the header).
3. **Each to-do item is linked to a user** in the database.
4. **Users can only see and modify their own to-dos.**

---

## **Getting Started**

### 1. **Install Dependencies**
```bash
cd todo-backend
npm install
```

### 2. **Run the App**
```bash
npm run start:dev
```
The server will start on [http://localhost:3000](http://localhost:3000)

### 3. **API Usage**

#### **Register a User**
```http
POST /auth/register
Content-Type: application/json
{
  "username": "alice",
  "password": "password123"
}
```
_Response:_ `{ "access_token": "..." }`

#### **Login**
```http
POST /auth/login
Content-Type: application/json
{
  "username": "alice",
  "password": "password123"
}
```
_Response:_ `{ "access_token": "..." }`

#### **Use the Token**
For all `/todos` endpoints, add this header:
```
Authorization: Bearer <access_token>
```

#### **Create a To-Do**
```http
POST /todos
Content-Type: application/json
Authorization: Bearer <token>
{
  "title": "Buy milk",
  "description": "From the supermarket"
}
```

#### **List Your To-Dos**
```http
GET /todos
Authorization: Bearer <token>
```

#### **Update a To-Do**
```http
PATCH /todos/1
Content-Type: application/json
Authorization: Bearer <token>
{
  "completed": true
}
```

#### **Delete a To-Do**
```http
DELETE /todos/1
Authorization: Bearer <token>
```

---

## **Project Structure & Explanation**

```
todo-backend/
  src/
    auth/         # Authentication (register, login, JWT)
    todos/        # To-do CRUD logic
    users/        # User entity and user logic
    app.module.ts # Main app module
    main.ts       # App entry point
```

### **Key Modules & Services**

#### 1. **TodosModule**
- **todos.controller.ts**: Defines REST API endpoints for to-dos. All routes are protected by JWT.
- **todos.service.ts**: Business logic for creating, reading, updating, and deleting to-dos. Ensures users can only access their own to-dos.
- **todo.entity.ts**: TypeORM entity (table) for to-do items. Each to-do is linked to a user.
- **DTOs**: Data Transfer Objects for validating create/update requests.

#### 2. **UsersModule**
- **user.entity.ts**: TypeORM entity (table) for users. Stores username and hashed password.
- **users.service.ts**: Handles user creation and lookup by username or ID.

#### 3. **AuthModule**
- **auth.controller.ts**: Endpoints for `/auth/register` and `/auth/login`.
- **auth.service.ts**: Handles registration (with password hashing), login, and JWT token creation.
- **jwt.strategy.ts**: Passport strategy for validating JWT tokens and attaching user info to requests.

#### 4. **app.module.ts**
- Main application module. Sets up database connection, imports all feature modules.

#### 5. **main.ts**
- Application entry point. Boots up the NestJS server.

---

## **Authentication Flow**
1. **Register**: User sends username and password to `/auth/register`. Password is hashed and user is saved. Returns a JWT token.
2. **Login**: User sends credentials to `/auth/login`. If correct, returns a JWT token.
3. **Access To-Dos**: User includes `Authorization: Bearer <token>` in requests to `/todos`. The backend checks the token, finds the user, and allows access only to their own to-dos.

---

## **How to Switch to PostgreSQL Later**
- Change the `TypeOrmModule.forRoot` config in `app.module.ts` to use PostgreSQL instead of SQLite.
- Install the `pg` package: `npm install pg`

---

## **Troubleshooting**
- If you get a 401 error, make sure you include the correct JWT token in the `Authorization` header.
- If you change entity files, restart the server to update the database schema.

---

## **Further Reading**
- [NestJS Docs](https://docs.nestjs.com/)
- [TypeORM Docs](https://typeorm.io/)
- [Passport.js Docs](http://www.passportjs.org/)

---

## **Contributing**
Pull requests and suggestions are welcome! This project is designed to be a learning resource for new backend developers.
