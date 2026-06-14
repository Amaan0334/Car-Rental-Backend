import pool from '../db/connection.js';

// POST /api/bookings
export const createBooking = async (req, res) => {
  try {
    const {
      car_id,
      customer_name,
      customer_email,
      customer_phone,
      pickup_date,
      return_date,
      pickup_location,
    } = req.body;

    // Validate required fields
    if (!car_id || !customer_name || !customer_email || !customer_phone || !pickup_date || !return_date) {
      return res.status(400).json({ success: false, message: 'All required fields must be provided' });
    }

    // Check car exists and is available
    const [cars] = await pool.execute('SELECT * FROM cars WHERE id = ? AND available = 1', [car_id]);
    if (cars.length === 0) {
      return res.status(400).json({ success: false, message: 'Car not available or not found' });
    }

    const car = cars[0];

    // Calculate total days and price
    const pickup = new Date(pickup_date);
    const returnD = new Date(return_date);
    const totalDays = Math.ceil((returnD - pickup) / (1000 * 60 * 60 * 24));

    if (totalDays <= 0) {
      return res.status(400).json({ success: false, message: 'Return date must be after pickup date' });
    }

    const totalPrice = totalDays * car.price_per_day;

    // Insert booking
    const [result] = await pool.execute(
      `INSERT INTO bookings 
        (car_id, customer_name, customer_email, customer_phone, pickup_date, return_date, pickup_location, total_days, total_price)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [car_id, customer_name, customer_email, customer_phone, pickup_date, return_date, pickup_location || null, totalDays, totalPrice]
    );

    // Mark car as unavailable
    await pool.execute('UPDATE cars SET available = 0 WHERE id = ?', [car_id]);

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      data: {
        booking_id: result.insertId,
        total_days: totalDays,
        total_price: totalPrice,
      },
    });
  } catch (error) {
    console.error('createBooking error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// GET /api/bookings
export const getBookings = async (req, res) => {
  try {
    const [rows] = await pool.execute(
      `SELECT b.*, c.name as car_name, c.brand, c.model 
       FROM bookings b 
       JOIN cars c ON b.car_id = c.id 
       ORDER BY b.created_at DESC`
    );
    res.json({ success: true, data: rows });
  } catch (error) {
    console.error('getBookings error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// GET /api/bookings/:id
export const getBookingById = async (req, res) => {
  try {
    const [rows] = await pool.execute(
      `SELECT b.*, c.name as car_name, c.brand, c.model, c.image_url
       FROM bookings b 
       JOIN cars c ON b.car_id = c.id 
       WHERE b.id = ?`,
      [req.params.id]
    );
    if (rows.length === 0) return res.status(404).json({ success: false, message: 'Booking not found' });
    res.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error('getBookingById error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// PATCH /api/bookings/:id/status
export const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['pending', 'confirmed', 'cancelled'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    const [result] = await pool.execute('UPDATE bookings SET status = ? WHERE id = ?', [status, req.params.id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    // If cancelled, mark car as available again
    if (status === 'cancelled') {
      const [bookings] = await pool.execute('SELECT car_id FROM bookings WHERE id = ?', [req.params.id]);
      if (bookings.length > 0) {
        await pool.execute('UPDATE cars SET available = 1 WHERE id = ?', [bookings[0].car_id]);
      }
    }

    res.json({ success: true, message: `Booking ${status} successfully` });
  } catch (error) {
    console.error('updateBookingStatus error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
