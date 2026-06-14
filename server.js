import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import carsRouter from './src/routes/cars.js';
import bookingsRouter from './src/routes/bookings.js';
import contactRouter from './src/routes/contact.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: [
    'http://localhost:5173',                          // Vite dev server
    'https://car-rental-system-ten-gamma.vercel.app', // Your deployed frontend
  ],
  methods: ['GET', 'POST', 'PATCH', 'DELETE'],
  credentials: true,
}));
app.use(express.json());

// Routes
app.use('/api/cars', carsRouter);
app.use('/api/bookings', bookingsRouter);
app.use('/api/contact', contactRouter);

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'Premium Transport Services API is running ✅' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
