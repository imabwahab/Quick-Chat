# Quick-Chat

A full-stack real-time chat application (MERN + Socket.io).

- **Frontend:** React 19, Vite, Tailwind CSS, React Router, Socket.io client
- **Backend:** Node.js, Express, MongoDB (Mongoose), Socket.io, JWT auth
- **Image storage:** Cloudinary

## Features

- Email/password **signup & login** with JWT authentication
- **Real-time messaging** over Socket.io (instant delivery while both users are online)
- **Online/offline status** indicators
- **Unread message** counts per conversation
- **Image attachments** in chats and **profile pictures** (uploaded to Cloudinary)
- Editable **profile** (name, bio, avatar)
- Responsive layout (desktop + mobile)

## Project structure

```
Quick-Chat/
├── server/        # Express + MongoDB + Socket.io API
└── user/          # React + Vite frontend
```

## Prerequisites

- Node.js 18+
- A [MongoDB Atlas](https://www.mongodb.com/atlas) cluster (free tier is fine)
- A [Cloudinary](https://cloudinary.com) account (free tier is fine)

## Setup

### 1. Backend

```bash
cd server
npm install
```

Create `server/.env` (copy from `.env.example`) and fill in your credentials:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net
JWT_SECRET=some_long_random_string
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

> Note: `MONGODB_URI` should **not** include a trailing database name. The
> server appends `/quick-chat` automatically.

Start the backend:

```bash
npm run server   # dev mode with nodemon
# or
npm start        # plain node
```

The API runs on `http://localhost:5000`.

### 2. Frontend

```bash
cd user
npm install
```

`user/.env` already points at the local backend:

```env
VITE_BACKEND_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

Open the printed URL (default `http://localhost:5173`).

## Usage

1. Create an account on the signup screen (you'll be asked for a short bio).
2. Open a second account in a separate browser / incognito window to chat
   between two users and see real-time delivery and online status.

## Deployment

The two halves deploy to different hosts: the frontend is static (Vercel is ideal),
while the backend needs a **persistent process** for Socket.io, so it goes on Render
(Vercel's serverless functions can't hold WebSocket connections).

### Backend → Render

1. Push this repo to GitHub.
2. On [Render](https://render.com): **New > Blueprint**, connect the repo. It reads
   [`render.yaml`](render.yaml) and creates the `quick-chat-server` web service from `server/`.
3. Add the environment variables when prompted: `MONGODB_URI`, `JWT_SECRET`,
   `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, and
   `CLIENT_URL` (your Vercel frontend URL, e.g. `https://quick-chat.vercel.app`).
   Render provides `PORT` automatically.
4. Deploy and copy the service URL, e.g. `https://quick-chat-server.onrender.com`.

> Free Render instances sleep when idle, so the first request after a pause has a
> cold start of a few seconds.

### Frontend → Vercel

1. On [Vercel](https://vercel.com): **Add New > Project**, import the repo, and set the
   **Root Directory** to `user/`. Vercel auto-detects Vite.
2. Add an environment variable `VITE_BACKEND_URL` = your Render backend URL.
3. Deploy. [`user/vercel.json`](user/vercel.json) handles SPA routing so deep links work.

After both are live, make sure the backend's `CLIENT_URL` matches the Vercel domain
so CORS and Socket.io accept the frontend.

## API overview

| Method | Endpoint                       | Description                       |
| ------ | ------------------------------ | --------------------------------- |
| POST   | `/api/auth/signup`             | Register a new user               |
| POST   | `/api/auth/login`              | Log in                            |
| GET    | `/api/auth/check`              | Validate token, return user       |
| PUT    | `/api/auth/update-profile`     | Update name/bio/avatar            |
| GET    | `/api/messages/users`          | Sidebar users + unseen counts     |
| GET    | `/api/messages/:id`            | Conversation with a user          |
| POST   | `/api/messages/send/:id`       | Send a message (text and/or image)|
| PUT    | `/api/messages/mark/:id`       | Mark a message as seen            |

All `/api/messages/*` and the profile/check routes require a valid JWT sent in
the `token` request header.
