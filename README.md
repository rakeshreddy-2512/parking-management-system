# Vehicle Parking Management System

A full-stack parking platform built with **React + Tailwind CSS** (frontend) and **Node.js + Express + MongoDB** (backend), featuring:

- Slot booking workflow
- QR-based vehicle entry ticket generation
- Payment management APIs
- Analytics dashboard
- JWT authentication (register/login)

## Architecture

```text
client/ (React + Vite + Tailwind)
server/ (Express + MongoDB + Mongoose)
```

## Core Features

### 1) Authentication
- User registration and login
- JWT-based route protection

### 2) Slot Booking
- Book free parking slots
- Store booking metadata (vehicle number, time range)
- Prevent booking of unavailable slots

### 3) QR Entry System
- Generates QR image payload for each booking
- QR includes bookingId, vehicle number, and slot code

### 4) Payment Management
- Create and list parking payments
- Track amount, method, and payment status

### 5) Analytics Dashboard
- Booking totals
- Paid revenue aggregation
- Slot inventory overview

## Tech Stack

- **Frontend:** React, React Router, Tailwind CSS, Recharts, QRCode React
- **Backend:** Node.js, Express, Mongoose, JWT, bcryptjs, qrcode
- **Database:** MongoDB

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB running locally or cloud URI

### Install

```bash
npm install
npm install -w client
npm install -w server
```

### Configure backend env

```bash
cp server/.env.example server/.env
```

Update values in `server/.env`.

### Run in development

```bash
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

## API Overview

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/bookings` (auth)
- `POST /api/bookings` (auth)
- `GET /api/payments` (auth)
- `POST /api/payments` (auth)
- `GET /api/analytics` (auth)

## Suggested Production Enhancements

- Role-based access for admins/operators
- Live slot occupancy with IoT/camera integration
- Stripe/Razorpay/PayPal integration
- WebSocket real-time updates
- Unit/integration/e2e tests with CI pipeline
- Docker + Kubernetes deployment setup

## License

MIT
