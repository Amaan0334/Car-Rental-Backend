import pool from '../db/connection.js';

// GET /api/cars
export const getCars = async (req, res) => {
  try {
    const { category, available, search } = req.query;
    let query = 'SELECT * FROM cars WHERE 1=1';
    const params = [];

    if (category) {
      query += ' AND category = ?';
      params.push(category);
    }
    if (available !== undefined) {
      query += ' AND available = ?';
      params.push(available === 'true' ? 1 : 0);
    }
    if (search) {
      query += ' AND (name LIKE ? OR brand LIKE ? OR model LIKE ?)';
      const term = `%${search}%`;
      params.push(term, term, term);
    }

    query += ' ORDER BY created_at DESC';
    const [rows] = await pool.execute(query, params);
    res.json({ success: true, data: rows });
  } catch (error) {
    console.error('getCars error:', error.message, error.code);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// GET /api/cars/:id
export const getCarById = async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM cars WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ success: false, message: 'Car not found' });
    res.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error('getCarById error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
