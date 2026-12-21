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

## Live deployment

The app runs at **https://mean-notes-app.vercel.app** - one Vercel project serving both halves:

- the Angular client is built from `notes-app-frontend/` and served from the project root;
- the Express API is mounted as a single serverless function in `api/index.js`, reachable under `/api/...` (for example `https://mean-notes-app.vercel.app/api/notes`).

`api/index.js` is deploy plumbing, not app logic: it opens the MongoDB connection (serverless functions can be frozen between requests), strips the `/api` prefix, and hands the request to the unchanged Express app in `notes-app/app.js`. `vercel.json` holds the build command, the output directory and the rewrites that send `/api/*` to the function and every other path to `index.html`, so Angular's routes survive a page reload.

The client calls the API on its own origin: `src/app/services/auth.ts`, `note.ts` and `admin.ts` use `/api` in the deployed build and `http://localhost:3000` when you run `ng serve` on port 4200.

### Environment variables

Set these on the Vercel project (Project -> Settings -> Environment Variables):

| Name | Value |
| --- | --- |
| `MONGO_USER` | the Atlas database user |
| `MONGO_PASS` | that user's password |
| `MONGO_HOST` | the Atlas host, e.g. `cluster0.xxxxx.mongodb.net` |
| `JWT_SECRET` | a long random string |

`MONGO_URL` also works instead of the three `MONGO_*` values; `config/db.js` prefers it when it is set.

### Admin access

Registration always creates a `user`. To get the admin dashboard, set `role: "admin"` on a user document in Atlas (Data Explorer -> `notesDB` -> `users`), then log in again so the new token carries the role. The Notes page then shows an **Admin** button, and `/admin` lists every user and every note with a delete action.

### Other hosts

Any Node host works the same way: `notes-app/` needs `MONGO_URL` (or the three `MONGO_*` values) and `JWT_SECRET`, plus a start command of `npm start`. Build the client with `npm run build` and point its API base at that server's URL.
