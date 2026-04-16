# ✦ Grandeur Hotel Management System

A full-stack hotel management application with a luxury dark UI,
built with **HTML/CSS/JS** (frontend) + **Node.js + Express + MongoDB** (backend).

---

## ✦ Features

| Module | Features |
|--------|----------|
| **Dashboard** | Live stats, recent bookings, room status donut chart |
| **Rooms** | Grid view, filter by status, add rooms, real-time status colors |
| **Bookings** | Full CRUD, status lifecycle (Pending → Confirmed → Checked-In → Checked-Out) |
| **Guests** | Profile cards with stay count & spending, add/search guests |
| **Staff** | Staff directory with roles, departments, status |
| **Billing** | Invoice list, paid/unpaid/partial tracking |

---

## ✦ Project Structure

```
grandeur-hotel/
├── index.html      ← Frontend UI (single page, multi-section)
├── style.css       ← Full luxury dark design system
├── app.js          ← Frontend JS (navigation, rendering, API calls)
├── server.js       ← Node.js Express backend
├── package.json    ← Dependencies
└── .env            ← MongoDB URI & port config
```

---

## ✦ Setup Instructions

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)

### 1. Install dependencies
```bash
npm install
```

### 2. Configure MongoDB
Edit `.env`:
```
# Local MongoDB
MONGO_URI=mongodb://127.0.0.1:27017/grandeur_hotel

# OR MongoDB Atlas
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/grandeur_hotel
PORT=3000
```

### 3. Start the server
```bash
# Production
npm start

# Development (auto-restart)
npm run dev
```

### 4. Open browser
Navigate to: **http://localhost:3000**

---

## ✦ API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/rooms` | Get all rooms |
| POST | `/api/rooms` | Add new room |
| PUT | `/api/rooms/:id` | Update room |
| DELETE | `/api/rooms/:id` | Delete room |
| GET | `/api/guests` | Get all guests |
| POST | `/api/guests` | Add new guest |
| GET | `/api/bookings` | Get all bookings |
| POST | `/api/bookings` | Create booking (auto-updates room + guest) |
| PUT | `/api/bookings/:id` | Update booking status |
| DELETE | `/api/bookings/:id` | Delete booking (auto-frees room) |
| GET | `/api/staff` | Get all staff |
| POST | `/api/staff` | Add staff member |
| GET | `/api/invoices` | Get all invoices |
| GET | `/api/stats` | Dashboard statistics |

---

## ✦ Tech Stack

**Frontend**
- Vanilla HTML5, CSS3, JavaScript (ES2022)
- Google Fonts: Cormorant Garamond + DM Sans
- Font Awesome 6 icons

**Backend**
- Node.js + Express 4
- Mongoose ODM
- MongoDB (local or Atlas)
- CORS, dotenv

---

## ✦ Notes

- The frontend works **without the backend** using built-in mock data
- When the backend is running, it automatically syncs with MongoDB
- First launch seeds sample rooms, guests, and bookings automatically