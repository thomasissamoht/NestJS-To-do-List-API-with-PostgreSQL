# NestJS To-Do REST API

A REST API for user accounts and personal to-do lists, built with NestJS, TypeScript, and PostgreSQL. Users register or log in to receive a JWT, then manage only their own to-do items.

## Features

- Register and log in with username/password; passwords are hashed with bcrypt
- Create, list, retrieve, update, and delete to-do items
- Protect `/todos` routes with JWT authentication and scope records to the signed-in user
- Persist users and tasks in PostgreSQL through TypeORM
- Import the included Postman collection to try the endpoints

## Why I built it

The project demonstrates a modular API structure for authentication, users, and to-do operations, with JWT-guarded routes and a relational database.

## Tech stack

- NestJS and TypeScript
- PostgreSQL and TypeORM
- Passport JWT and bcrypt
- Jest for tests

## Run locally

You'll need Node.js and a running PostgreSQL instance. Create a database (for example, `todo_api`), then from the repository root:

```bash
npm install
```

Create a `.env` file in the repository root (copy `.env.example`) with connection settings for your PostgreSQL instance and a JWT secret:

```dotenv
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your-local-password
DB_DATABASE=todo_api
PORT=3000
# Required in production: use a long random value. Never commit a real secret.
JWT_SECRET=replace-with-a-long-random-secret
```

If `JWT_SECRET` is not set, the app falls back to a development-only secret so it can run locally — always set a real `JWT_SECRET` outside local development.

Start the API:

```bash
npm run start:dev
```

The API listens on `http://localhost:3000` by default. Keep `.env` out of version control.

## Endpoints

| Method | Route | Purpose | Auth |
|---|---|---|---|
| `POST` | `/auth/register` | Register and receive an access token | No |
| `POST` | `/auth/login` | Log in and receive an access token | No |
| `POST` | `/todos` | Create a to-do (`title`, optional `description`) | Bearer token |
| `GET` | `/todos` | List your to-dos | Bearer token |
| `GET` | `/todos/:id` | Get one of your to-dos | Bearer token |
| `PATCH` | `/todos/:id` | Update `title`, `description`, or `completed` | Bearer token |
| `DELETE` | `/todos/:id` | Delete one of your to-dos | Bearer token |

Use the returned `access_token` in the `Authorization: Bearer <token>` header for `/todos` requests. The included `TodoAPI.postman_collection.json` contains example requests.

## Tests

```bash
npm test
npm run test:e2e
```

## Development note

The current code uses TypeORM schema synchronization. The JWT signing key is read from the `JWT_SECRET` environment variable (with a development-only fallback). Before using this beyond local development, set a strong `JWT_SECRET` and use database migrations instead of automatic schema synchronization.
