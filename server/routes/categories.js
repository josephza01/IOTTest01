const express = require('express');
const db = require('../db');

const router = express.Router();

// GET /api/categories
router.get('/', async (req, res) => {
  try {
    const result = await db.query(
      `SELECT c.*, COUNT(p.id) as product_count
       FROM categories c
       LEFT JOIN products p ON c.id = p.category_id
       GROUP BY c.id
       ORDER BY c.name`
    );
    res.json(result.rows);
  } catch (err) {
    console.error('Get categories error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
