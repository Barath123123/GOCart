const express = require('express');

module.exports = function(db) {
  const router = express.Router();

  // Get all products' average ratings
  router.get('/all', (req, res) => {
    const query = `
      SELECT 
        product_id,
        AVG(rating) as avg_rating,
        COUNT(*) as total_ratings
      FROM ratings
      GROUP BY product_id
    `;

    db.query(query, (err, results) => {
      if (err) {
        return res.status(500).json({ 
          success: false, 
          error: 'Failed to fetch ratings' 
        });
      }

      res.json({
        success: true,
        ratings: results
      });
    });
  });

  // Get ratings for a specific product
  router.get('/product/:productId', (req, res) => {
    const { productId } = req.params;

    const query = `
      SELECT 
        r.*,
        u.full_name
      FROM ratings r
      JOIN users u ON r.user_id = u.id
      WHERE r.product_id = ?
      ORDER BY r.created_at DESC
    `;

    db.query(query, [productId], (err, results) => {
      if (err) {
        return res.status(500).json({ 
          success: false, 
          error: 'Failed to fetch product ratings' 
        });
      }

      // Calculate average
      const avgQuery = `
        SELECT 
          AVG(rating) as avg_rating,
          COUNT(*) as total_ratings
        FROM ratings
        WHERE product_id = ?
      `;

      db.query(avgQuery, [productId], (err, avgResults) => {
        if (err) {
          return res.status(500).json({ 
            success: false, 
            error: 'Failed to calculate average rating' 
          });
        }

        res.json({
          success: true,
          ratings: results,
          average: avgResults[0]
        });
      });
    });
  });

  // Get user's ratings
  router.get('/user/:userId', (req, res) => {
    const { userId } = req.params;

    const query = `
      SELECT 
        r.*,
        p.name as product_name,
        p.image as product_image
      FROM ratings r
      JOIN products p ON r.product_id = p.id
      WHERE r.user_id = ?
      ORDER BY r.created_at DESC
    `;

    db.query(query, [userId], (err, results) => {
      if (err) {
        return res.status(500).json({ 
          success: false, 
          error: 'Failed to fetch user ratings' 
        });
      }

      res.json({
        success: true,
        ratings: results
      });
    });
  });

  // Add or update rating
  router.post('/add', (req, res) => {
    const { user_id, product_id, rating } = req.body;

    // Validate input
    if (!user_id || !product_id || !rating) {
      return res.status(400).json({ 
        success: false, 
        error: 'User ID, Product ID, and rating are required' 
      });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ 
        success: false, 
        error: 'Rating must be between 1 and 5' 
      });
    }

    // Check if product exists
    db.query('SELECT id FROM products WHERE id = ?', [product_id], (err, results) => {
      if (err || results.length === 0) {
        return res.status(404).json({ 
          success: false, 
          error: 'Product not found' 
        });
      }

      // Insert or update rating
      const query = `
        INSERT INTO ratings (user_id, product_id, rating)
        VALUES (?, ?, ?)
        ON DUPLICATE KEY UPDATE rating = ?, updated_at = CURRENT_TIMESTAMP
      `;

      db.query(query, [user_id, product_id, rating, rating], (err) => {
        if (err) {
          return res.status(500).json({ 
            success: false, 
            error: 'Failed to save rating' 
          });
        }

        res.json({
          success: true,
          message: 'Rating saved successfully'
        });
      });
    });
  });

  // Delete rating
  router.delete('/remove', (req, res) => {
    const { user_id, product_id } = req.body;

    db.query(
      'DELETE FROM ratings WHERE user_id = ? AND product_id = ?',
      [user_id, product_id],
      (err, result) => {
        if (err) {
          return res.status(500).json({ 
            success: false, 
            error: 'Failed to remove rating' 
          });
        }

        if (result.affectedRows === 0) {
          return res.status(404).json({ 
            success: false, 
            error: 'Rating not found' 
          });
        }

        res.json({
          success: true,
          message: 'Rating removed successfully'
        });
      }
    );
  });

  // Get rating statistics for a product
  router.get('/stats/:productId', (req, res) => {
    const { productId } = req.params;

    const query = `
      SELECT 
        rating,
        COUNT(*) as count
      FROM ratings
      WHERE product_id = ?
      GROUP BY rating
      ORDER BY rating DESC
    `;

    db.query(query, [productId], (err, results) => {
      if (err) {
        return res.status(500).json({ 
          success: false, 
          error: 'Failed to fetch rating statistics' 
        });
      }

      // Calculate average and total
      const avgQuery = `
        SELECT 
          AVG(rating) as avg_rating,
          COUNT(*) as total_ratings
        FROM ratings
        WHERE product_id = ?
      `;

      db.query(avgQuery, [productId], (err, avgResults) => {
        if (err) {
          return res.status(500).json({ 
            success: false, 
            error: 'Failed to calculate statistics' 
          });
        }

        // Format distribution
        const distribution = {
          5: 0,
          4: 0,
          3: 0,
          2: 0,
          1: 0
        };

        results.forEach(row => {
          distribution[row.rating] = row.count;
        });

        res.json({
          success: true,
          average: avgResults[0].avg_rating || 0,
          total: avgResults[0].total_ratings || 0,
          distribution
        });
      });
    });
  });

  return router;
};