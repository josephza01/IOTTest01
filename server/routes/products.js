const express = require('express');
const db = require('../db');

const router = express.Router();

// GET /api/products/featured — must be before /:id
router.get('/featured', async (req, res) => {
  try {
    const result = await db.query(
      `SELECT p.*, c.name as category_name, c.slug as category_slug
       FROM products p
       LEFT JOIN categories c ON p.category_id = c.id
       WHERE p.featured = TRUE
       ORDER BY p.rating DESC
       LIMIT 8`
    );
    res.json(result.rows);
  } catch (err) {
    console.error('Get featured products error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/products
router.get('/', async (req, res) => {
  try {
    const {
      search,
      category,
      sort = 'created_at',
      order = 'desc',
      page = 1,
      limit = 12,
      min_price,
      max_price,
    } = req.query;

    let queryText = `
      SELECT p.*, c.name as category_name, c.slug as category_slug
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE 1=1
    `;
    const params = [];
    let paramIndex = 1;

    // Search filter
    if (search) {
      queryText += ` AND (LOWER(p.name) LIKE LOWER($${paramIndex}) OR LOWER(p.description) LIKE LOWER($${paramIndex}))`;
      params.push(`%${search}%`);
      paramIndex++;
    }

    // Category filter
    if (category) {
      queryText += ` AND c.slug = $${paramIndex}`;
      params.push(category);
      paramIndex++;
    }

    // Price range filters
    if (min_price) {
      queryText += ` AND p.price >= $${paramIndex}`;
      params.push(parseFloat(min_price));
      paramIndex++;
    }
    if (max_price) {
      queryText += ` AND p.price <= $${paramIndex}`;
      params.push(parseFloat(max_price));
      paramIndex++;
    }

    // Count total results
    const countQuery = queryText.replace(
      'SELECT p.*, c.name as category_name, c.slug as category_slug',
      'SELECT COUNT(*) as total'
    );
    const countResult = await db.query(countQuery, params);
    const total = parseInt(countResult.rows[0].total);

    // Sorting
    const validSorts = {
      price: 'p.price',
      rating: 'p.rating',
      name: 'p.name',
      created_at: 'p.created_at',
      review_count: 'p.review_count',
    };
    const sortColumn = validSorts[sort] || 'p.created_at';
    const sortOrder = order.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';
    queryText += ` ORDER BY ${sortColumn} ${sortOrder}`;

    // Pagination
    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(50, Math.max(1, parseInt(limit)));
    const offset = (pageNum - 1) * limitNum;

    queryText += ` LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
    params.push(limitNum, offset);

    const result = await db.query(queryText, params);

    res.json({
      products: result.rows,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        pages: Math.ceil(total / limitNum),
      },
    });
  } catch (err) {
    console.error('Get products error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/products/:id
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query(
      `SELECT p.*, c.name as category_name, c.slug as category_slug
       FROM products p
       LEFT JOIN categories c ON p.category_id = c.id
       WHERE p.id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error('Get product error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
