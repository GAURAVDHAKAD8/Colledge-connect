# Stack — Task Tracker (MERN)

A full-stack task tracker built with MongoDB, Express, React (Vite), and Node.js.

## Features

- Create, view, update, and delete tasks (CRUD)
- Form validation (title length, description length) on both frontend and backend
- REST API with proper status codes and JSON responses
- MongoDB integration via Mongoose, with schema-level validation
- Responsive UI, works down to mobile width
- Dynamic updates without page refresh (single-page React app, fetch-based state updates)
- **Bonus:** filtering by status/priority, sorting by date/priority/title, toast notifications, reusable components (TaskCard, TaskForm, FilterBar, Toast), environment variables for config

## Project structure

```
task-tracker/
  backend/     Express + MongoDB REST API
  frontend/    React + Vite client
```

## Run locally

### 1. Backend

```bash
cd backend
cp .env.example .env
# edit .env and paste your MongoDB connection string into MONGO_URI
npm install
npm run dev      # or: npm start
```

The API runs on `http://localhost:5000` by default. Health check: `GET /api/health`.

### 2. Frontend

```bash
cd frontend
cp .env.example .env
# .env already points to http://localhost:5000/api, change if needed
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## API endpoints

| Method | Endpoint           | Description                          |
|--------|---------------------|---------------------------------------|
| GET    | /api/tasks           | List tasks (supports `?status=`, `?priority=`, `?sortBy=`, `?order=`) |
| GET    | /api/tasks/:id        | Get a single task                    |
| POST   | /api/tasks           | Create a task                        |
| PUT    | /api/tasks/:id        | Update a task                        |
| DELETE | /api/tasks/:id        | Delete a task                        |

## Deployment

### Database — MongoDB Atlas (free tier)
1. Create a free cluster at https://www.mongodb.com/cloud/atlas
2. Create a database user + allow network access from anywhere (0.0.0.0/0) for simplicity
3. Copy the connection string into `MONGO_URI`

### Backend — Render
1. Push this repo to GitHub
2. On https://render.com → New → Web Service → connect your repo, root directory `backend`
3. Build command: `npm install`, Start command: `npm start`
4. Add environment variable `MONGO_URI` with your Atlas connection string
5. Deploy. Note the public URL, e.g. `https://your-app.onrender.com`

### Frontend — Vercel
1. On https://vercel.com → New Project → import your repo, root directory `frontend`
2. Add environment variable `VITE_API_URL` = `https://your-app.onrender.com/api`
3. Deploy. Vercel auto-detects Vite.

Once both are deployed, open the Vercel URL — it will talk to your Render backend.

## Tech stack

- **Frontend:** React 18, Vite, Axios
- **Backend:** Node.js, Express, Mongoose
- **Database:** MongoDB
