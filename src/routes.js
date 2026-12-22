const express = require('express');
const pool = require('./db');
const { calculateWaitHours } = require('./rule');
const { httpRequestsTotal } = require('./metrics');

const router = express.Router();

router.get('/api/training-bookings', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM training_bookings ORDER BY id');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/api/training-bookings', async (req, res) => {
  try {
    const { client, item, sessions, plan } = req.body;
    const wait_hours = calculateWaitHours(plan);
    const result = await pool.query(
      'INSERT INTO training_bookings (client, item, sessions, plan, wait_hours) VALUES ($1,$2,$3,$4,$5) RETURNING *',
      [client, item, sessions, plan, wait_hours]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
