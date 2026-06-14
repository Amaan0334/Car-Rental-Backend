# Premium Transport Services — Backend API

Node.js + Express + MySQL REST API for the car rental frontend.

---

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
```bash
cp .env.example .env
```
Edit `.env` with your MySQL credentials.

### 3. Set up the database
```bash
mysql -u root -p < src/db/schema.sql
```
This creates the `car_rental` database, all tables, and adds 6 sample cars.

### 4. Start the server
```bash
npm run dev     # development (auto-restart on changes)
npm start       # production
```

Server runs on **http://localhost:5000**

---

## API Endpoints

### Cars
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/cars` | Get all cars |
| GET | `/api/cars?category=SUV` | Filter by category |
| GET | `/api/cars?available=true` | Filter by availability |
| GET | `/api/cars?search=toyota` | Search cars |
| GET | `/api/cars/:id` | Get single car |

### Bookings
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/bookings` | Create a booking |
| GET | `/api/bookings` | Get all bookings |
| GET | `/api/bookings/:id` | Get single booking |
| PATCH | `/api/bookings/:id/status` | Update status (pending/confirmed/cancelled) |

### Contact
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/contact` | Submit contact form |
| GET | `/api/contact` | Get all messages |

---

## Booking Request Body (POST /api/bookings)
```json
{
  "car_id": 1,
  "customer_name": "John Doe",
  "customer_email": "john@example.com",
  "customer_phone": "+92-300-1234567",
  "pickup_date": "2025-07-01",
  "return_date": "2025-07-05",
  "pickup_location": "Lahore Airport"
}
```

## Contact Request Body (POST /api/contact)
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "phone": "+92-300-9876543",
  "subject": "Rental Inquiry",
  "message": "I'd like to know more about your SUV options."
}
```

---

## Connecting to Your React Frontend

In your React project, set the base URL:
```js
// src/api/config.js
export const API_BASE_URL = 'http://localhost:5000';
```

Example fetch call:
```js
const res = await fetch(`${API_BASE_URL}/api/cars`);
const { data } = await res.json();
```
