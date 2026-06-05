# TechZone — Electronics E-Commerce (MERN)

A full-stack electronics store built with MongoDB, Express, React, and Node.js.

## Project Structure

```
cloudcart-mern-main/
├── client/          # React frontend (Vite + Tailwind)
└── server/          # Express backend (Node.js + MongoDB)
```

## Prerequisites

- Node.js 18+
- MongoDB (local) or a [MongoDB Atlas](https://www.mongodb.com/atlas) account

---

## Setup — Backend

```bash
cd server
npm install
```

Create `server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/techzone
JWT_SECRET=change_this_to_a_long_random_string
SESSION_SECRET=change_this_to_another_random_string
NODE_ENV=development
```

Start the backend:

```bash
npm run dev      # development (nodemon)
npm start        # production
```

The server runs on **http://localhost:5000**

---

## Setup — Frontend

```bash
cd client
npm install
npm run dev
```

The client runs on **http://localhost:5173** and proxies `/api` requests to the backend.

---

## Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Server port (default: 5000) |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret for signing JWT tokens |
| `SESSION_SECRET` | Secret for express-session |
| `NODE_ENV` | `development` or `production` |

---

## Deployment (Render)

- **Backend service**: Root directory `server`, build command `npm install`, start command `npm start`
- **Frontend service**: Root directory `client`, build command `npm run build`, publish directory `dist`
- Set all environment variables in the Render dashboard — never commit `.env` to git

---

## Features

- 🖥️ Electronics product catalog with categories, brands, specs
- 🛒 Shopping cart (persisted in localStorage)
- 🔐 JWT authentication + sessions
- 📦 Order management with status tracking
- 💳 Manual payment proof upload
- ⚙️ Admin dashboard (products, users, orders)
