# Mean Notes App

A full-stack notes application on the MEAN stack (MongoDB, Express, Angular, Node.js). People register and log in, then create, edit and delete their own notes. A user with the `admin` role also gets a dashboard that lists every user and every note and can delete any note.

Two folders:

- `notes-app/` - the REST API (Node.js, Express, MongoDB with Mongoose, JWT auth, bcrypt password hashing)
- `notes-app-frontend/` - the Angular client (Angular 22, standalone components, Router, HttpClient, Bootstrap)

## Architecture

The API is split in layers: routes -> controllers -> models, with auth middleware in between.

| File | Role |
| --- | --- |
| `notes-app/server.js` | Entry point: loads `.env`, connects to MongoDB, starts Express |
| `notes-app/app.js` | Builds the Express app: CORS, JSON body parsing, mounts the routers, `GET /` welcome message, `GET /profile` protected test route |
| `notes-app/config/db.js` | Mongoose connection using `MONGO_URL` |
| `notes-app/models/User.js` | `name`, `email` (unique), hashed `password`, `role` (`user` or `admin`) |
| `notes-app/models/Note.js` | `title`, `content`, `user` reference, timestamps |
| `notes-app/controllers/authController.js` | Register (hashes the password) and login (returns a JWT valid 1 day) |
| `notes-app/controllers/noteController.js` | Create, list, update and delete the logged-in user's own notes |
| `notes-app/controllers/adminController.js` | List all users, list all notes, delete any note |
| `notes-app/middleware/authMiddleware.js` | Reads `Authorization: Bearer <token>`, verifies it with `JWT_SECRET`, puts the payload on `req.user` |
| `notes-app/middleware/adminMiddleware.js` | Returns 403 unless `req.user.role === "admin"` |

The Angular client has three routes: `/register`, `/login`, and `/notes` behind an `authGuard`. `src/app/services/auth.ts` and `src/app/services/note.ts` call the API, and the JWT is kept in `localStorage` and sent as a Bearer token.

## API routes

| Method | Path | Auth | Body | What it does |
| --- | --- | --- | --- | --- |
| POST | `/register` | none | `name`, `email`, `password` | Creates a user, password hashed with bcrypt |
| POST | `/login` | none | `email`, `password` | Returns `{ token }` |
| GET | `/` | none | - | Welcome text, useful to check the server is up |
| GET | `/profile` | Bearer token | - | Echoes the decoded token (`id`, `role`) |
| GET | `/notes` | Bearer token | - | The logged-in user's notes |
| POST | `/notes` | Bearer token | `title`, `content` | Creates a note for the logged-in user |
| PUT | `/notes/:id` | Bearer token | `title`, `content` | Updates one of the user's own notes |
| DELETE | `/notes/:id` | Bearer token | - | Deletes one of the user's own notes |
| GET | `/admin/users` | Bearer token + admin | - | All users, passwords excluded |
| GET | `/admin/notes` | Bearer token + admin | - | All notes, with the author's name and email |
| DELETE | `/admin/notes/:id` | Bearer token + admin | - | Deletes any note |

## Run it locally

You need Node.js 18+ and a MongoDB database (a local server or a free MongoDB Atlas cluster).

### 1. API

```bash
cd notes-app
npm install
cp .env.example .env
# edit .env: set MONGO_URL and a long random JWT_SECRET
npm run dev        # nodemon, reloads on change - or: npm start
```

The API listens on `http://localhost:3000` by default.

### 2. Angular client

```bash
cd notes-app-frontend
npm install
npm start
```

Open `http://localhost:4200`. The client expects the API at `http://localhost:3000`; that base URL is set in `src/app/services/auth.ts` and `src/app/services/note.ts` if you need to point it somewhere else.

### 3. Admin routes

Registration always creates a `user`. To try the admin endpoints, set `role: "admin"` on a user document in MongoDB, then log in again so the new token carries the admin role.

## Notes

- `.env` is not in the repository. Copy `.env.example` and fill in your own values.
- `notes-app-frontend/.angular` and `node_modules` are build output, not source.

## Deploy it live (free tier)

GitHub Pages cannot host this app: the API needs Node and a database. The free path is three pieces:

1. **Database - MongoDB Atlas free cluster**
   Create a free account at [cloud.mongodb.com](https://cloud.mongodb.com), create an M0 cluster, add a database user, allow network access from `0.0.0.0/0`, and copy the connection string. It looks like `mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/notesDB`.

2. **API - Render free web service**
   New Web Service from this repository, root directory `notes-app`, build command `npm install`, start command `npm start`. Set `MONGO_URL` to the Atlas string and `JWT_SECRET` to a long random string (`PORT` is provided by Render). Note the URL, for example `https://notes-api.onrender.com`.

3. **Client - Angular**
   Point the client at the API: the base URL is `http://localhost:3000` in `notes-app-frontend/src/app/services/auth.ts` and `note.ts`; change it to the Render URL, then `npm run build` and publish the output to GitHub Pages, Vercel or Netlify.

Free-tier notes: a Render free service sleeps after inactivity, so the first request after a quiet period takes about 30 seconds, and an Atlas M0 cluster has a 512 MB limit.
