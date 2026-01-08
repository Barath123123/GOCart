// wishlistRoutes.js
const express = require('express');
const router = express.Router();
const db = require('../config/database'); // Your database connection

// Get user's wishlist
router.get('/wishlist/:userId', (req, res) => {
  const { userId } = req.params;

  const query = `
    SELECT w.*, p.name, p.price, p.image, p.category, p.stock
    FROM wishlist w
    JOIN products p ON w.product_id = p.id
    WHERE w.user_id = ?
    ORDER BY w.created_at DESC
  `;

  db.query(query, [userId], (err, results) => {
    if (err) {
      console.error('Error fetching wishlist:', err);
      return res.status(500).json({ 
        success: false, 
        error: 'Failed to fetch wishlist' 
      });
    }

    res.json({ 
      success: true, 
      wishlist: results 
    });
  });
});

// Add item to wishlist
router.post('/wishlist/add', (req, res) => {
  const { user_id, product_id } = req.body;

  if (!user_id || !product_id) {
    return res.status(400).json({ 
      success: false, 
      error: 'User ID and Product ID are required' 
    });
  }

  // Check if already in wishlist
  const checkQuery = 'SELECT * FROM wishlist WHERE user_id = ? AND product_id = ?';
  
  db.query(checkQuery, [user_id, product_id], (err, results) => {
    if (err) {
      console.error('Error checking wishlist:', err);
      return res.status(500).json({ 
        success: false, 
        error: 'Failed to check wishlist' 
      });
    }

    if (results.length > 0) {
      return res.status(400).json({ 
        success: false, 
        error: 'Product already in wishlist' 
      });
    }

    // Add to wishlist
    const insertQuery = 'INSERT INTO wishlist (user_id, product_id) VALUES (?, ?)';
    
    db.query(insertQuery, [user_id, product_id], (err, result) => {
      if (err) {
        console.error('Error adding to wishlist:', err);
        return res.status(500).json({ 
          success: false, 
          error: 'Failed to add to wishlist' 
        });
      }

      res.json({ 
        success: true, 
        message: 'Product added to wishlist',
        wishlistId: result.insertId
      });
    });
  });
});

// Remove item from wishlist
router.delete('/wishlist/remove', (req, res) => {
  const { user_id, product_id } = req.body;

  if (!user_id || !product_id) {
    return res.status(400).json({ 
      success: false, 
      error: 'User ID and Product ID are required' 
    });
  }

  const query = 'DELETE FROM wishlist WHERE user_id = ? AND product_id = ?';
  
  db.query(query, [user_id, product_id], (err, result) => {
    if (err) {
      console.error('Error removing from wishlist:', err);
      return res.status(500).json({ 
        success: false, 
        error: 'Failed to remove from wishlist' 
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ 
        success: false, 
        error: 'Product not found in wishlist' 
      });
    }

    res.json({ 
      success: true, 
      message: 'Product removed from wishlist' 
    });
  });
});

// Clear entire wishlist for a user
router.delete('/wishlist/clear/:userId', (req, res) => {
  const { userId } = req.params;

  const query = 'DELETE FROM wishlist WHERE user_id = ?';
  
  db.query(query, [userId], (err, result) => {
    if (err) {
      console.error('Error clearing wishlist:', err);
      return res.status(500).json({ 
        success: false, 
        error: 'Failed to clear wishlist' 
      });
    }

    res.json({ 
      success: true, 
      message: 'Wishlist cleared',
      deletedCount: result.affectedRows
    });
  });
});

module.exports = router;