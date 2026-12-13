# Nexus Social Graph

A small social feed in two parts: a GraphQL API with JWT auth, image uploads and Socket.io updates, and a React client that talks to it through Apollo.

## Stack

- API: Node.js, Express, GraphQL with express-graphql, MongoDB with Mongoose, JWT, bcryptjs, multer for uploads, Socket.io
- Client: React 18 with Vite, Apollo Client, React Router, Tailwind CSS, socket.io-client

## Run it with Docker

```bash
git clone https://github.com/Osamaosy/nexus-graphql-social.git
cd nexus-graphql-social
docker compose up --build
```

In a second terminal, load the demo data:

```bash
docker compose exec api node scripts/seed.js
```

Open <http://localhost:5173> and log in with `demo@nexus.local` / `demo1234`. The API answers on <http://localhost:8080/graphql> and GraphiQL is enabled there.

## Run it locally

Requirements: Node.js 18 or newer, and MongoDB 6 or newer running locally (or a MongoDB Atlas connection string).

### 1. Clone

```bash
git clone https://github.com/Osamaosy/nexus-graphql-social.git
cd nexus-graphql-social
```

### 2. API (folder `api-gateway`)

```bash
cd api-gateway
npm install
cp .env.example .env      # then set MONGODB_URI and JWT_SECRET
mkdir -p images           # multer writes uploads here
npm run seed              # demo account and three posts
npm run dev               # http://localhost:8080
```

### 3. Client (folder `web-app`), in a second terminal

```bash
cd web-app
npm install
cp .env.example .env      # points at the API on port 8080
npm run dev               # http://localhost:5173
```

Demo login after seeding: `demo@nexus.local` / `demo1234`.

## Environment variables

API (`api-gateway/.env`):

| Variable | Required | Purpose |
| --- | --- | --- |
| `MONGODB_URI` | yes | MongoDB connection string |
| `JWT_SECRET` | yes | Secret used to sign and verify JWTs |
| `PORT` | no | Port the API listens on, defaults to `8080` |

Client (`web-app/.env`):

| Variable | Required | Purpose |
| --- | --- | --- |
| `VITE_GRAPHQL_URL` | no | GraphQL endpoint, defaults to `http://localhost:8080/graphql` |
| `VITE_SOCKET_URL` | no | Socket.io endpoint, defaults to `http://localhost:8080` |

## Scripts

| Where | Command | What it does |
| --- | --- | --- |
| `api-gateway` | `npm start` | Start the API with `node` |
| `api-gateway` | `npm run dev` | Start with `nodemon` and reload on change |
| `api-gateway` | `npm run seed` | Insert a demo account and three posts |
| `web-app` | `npm run dev` | Vite dev server |
| `web-app` | `npm run build` | Production build into `dist/` |

## How auth works

`createUser` and `login` mutations return a JWT signed with `JWT_SECRET`. The client keeps it in `localStorage` and sends it as `Authorization: Bearer <token>`. The middleware in `api-gateway/middleware/auth.js` verifies the token and sets `req.userId` and `req.isAuth`; resolvers that write data check `req.isAuth` before touching MongoDB.

## Project structure

```
api-gateway/
  app.js                express app, multer, graphql endpoint, socket.io, database connection
  graphql/schema.js     schema definition
  graphql/resolvers.js  query and mutation resolvers
  middleware/auth.js    JWT check that sets req.userId
  models/               Mongoose schemas for users and posts
  util/file.js          image cleanup helper
  scripts/seed.js       demo data for local development
  images/               uploaded post images

web-app/
  src/lib/apolloClient.js  Apollo client and auth header
  src/lib/socketClient.js  Socket.io client
  src/context/             auth state
  src/pages/               feed, login, signup
  src/components/          modals and protected routes
```

## Notes

- Uploaded images are stored on disk under `api-gateway/images` and served from `/images`, so that folder must exist and be writable.
- Socket.io runs on the same port as the API.

## Author

Osama Ibrahim, backend developer (Node.js, TypeScript). [LinkedIn](https://www.linkedin.com/in/osama-rezk)
