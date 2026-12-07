# Nebula — Connect Beyond

A full-stack social-media dashboard inspired by the supplied Nebula UI reference.

## Stack
- Frontend: React + Vite + React Router + Axios + Lucide React
- Backend: Node.js + Express + MongoDB/Mongoose + JWT + Socket.IO
- Uploads: Multer (local `backend/uploads` folder)
- Authentication: JWT + bcryptjs

## Features
- Register / login / logout
- Protected routes
- Home feed
- Create text/photo/reel/story posts
- Stories
- Like and comment on posts
- Friends list and friend requests
- Messages API + Socket.IO real-time messaging foundation
- User search
- Profile page
- Notifications
- Trending hashtags
- Settings
- Responsive dark Nebula UI

## 1. Backend

```bash
cd backend
npm install
```

Copy `.env.example` to `.env` and set your MongoDB connection string and JWT secret.

```bash
npm run dev
```

Backend runs on `http://localhost:5000`.

## 2. Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend normally runs on `http://localhost:3000`.

## 3. MongoDB

For MongoDB Atlas, use:

```env
MONGO_URI=mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/nebula?retryWrites=true&w=majority
```

Do not commit a real password, JWT secret, or Atlas connection string.

## Demo account

Create an account from the Register page. The app does not ship with a hard-coded password.

## Project structure

```text
nebula-social/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── backend/
    ├── src/
    │   ├── config/
    │   ├── controllers/
    │   ├── middleware/
    │   ├── models/
    │   ├── routes/
    │   └── server.js
    ├── uploads/
    ├── .env.example
    └── package.json
```

## Notes

This is a working MVP foundation rather than a production social network. Before deploying publicly, add rate limiting, stronger validation, cloud object storage, content moderation, email verification, password reset, CSRF/origin controls where appropriate, secure cookie/session strategy, audit logs, and production logging.
