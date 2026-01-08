const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Middleware to verify token (simple version)
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ success: false, error: 'No token provided' });
  }
  // For simplicity, we'll pass user_id in headers
  // In production, decode JWT token here
  next();
};

// GET - Get user's cart items
router.get('/:userId', (req, res) => {
  const { userId } = req.params;
  
  const query = `
    SELECT 
      c.id as cart_id,
      c.quantity,
      c.added_at,
      p.id as product_id,
      p.name,
      p.price,
      p.category,
      p.image,
      p.stock,
      (p.price * c.quantity) as subtotal
    FROM cart c
    INNER JOIN products p ON c.product_id = p.id
    WHERE c.user_id = ?
    ORDER BY c.added_at DESC
  `;
  
  db.query(query, [userId], (err, results) => {
    if (err) {
      console.error('Error fetching cart:', err);
      return res.status(500).json({ success: false, error: 'Failed to fetch cart' });
    }
    
    const total = results.reduce((sum, item) => sum + parseFloat(item.subtotal), 0);
    
    res.json({ 
      success: true, 
      cart: results,
      total: total.toFixed(2),
      count: results.length
    });
  });
});

// POST - Add item to cart
router.post('/add', (req, res) => {
  const { user_id, product_id, quantity = 1 } = req.body;
  
  if (!user_id || !product_id) {
    return res.status(400).json({ success: false, error: 'User ID and Product ID are required' });
  }
  
  // Check if item already exists in cart
  const checkQuery = 'SELECT * FROM cart WHERE user_id = ? AND product_id = ?';
  
  db.query(checkQuery, [user_id, product_id], (err, results) => {
    if (err) {
      console.error('Error checking cart:', err);
      return res.status(500).json({ success: false, error: 'Database error' });
    }
    
    if (results.length > 0) {
      // Update quantity if item exists
      const newQuantity = results[0].quantity + quantity;
      const updateQuery = 'UPDATE cart SET quantity = ? WHERE id = ?';
      
      db.query(updateQuery, [newQuantity, results[0].id], (updateErr) => {
        if (updateErr) {
          console.error('Error updating cart:', updateErr);
          return res.status(500).json({ success: false, error: 'Failed to update cart' });
        }
        
        res.json({ 
          success: true, 
          message: 'Cart updated successfully',
          cart_id: results[0].id
        });
      });
    } else {
      // Insert new item
      const insertQuery = 'INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)';
      
      db.query(insertQuery, [user_id, product_id, quantity], (insertErr, result) => {
        if (insertErr) {
          console.error('Error adding to cart:', insertErr);
          return res.status(500).json({ success: false, error: 'Failed to add to cart' });
        }
        
        res.status(201).json({ 
          success: true, 
          message: 'Item added to cart successfully',
          cart_id: result.insertId
        });
      });
    }
  });
});

// PUT - Update cart item quantity
router.put('/update/:cartId', (req, res) => {
  const { cartId } = req.params;
  const { quantity } = req.body;
  
  if (quantity < 1) {
    return res.status(400).json({ success: false, error: 'Quantity must be at least 1' });
  }
  
  const query = 'UPDATE cart SET quantity = ? WHERE id = ?';
  
  db.query(query, [quantity, cartId], (err, result) => {
    if (err) {
      console.error('Error updating cart:', err);
      return res.status(500).json({ success: false, error: 'Failed to update cart' });
    }
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, error: 'Cart item not found' });
    }
    
    res.json({ success: true, message: 'Cart updated successfully' });
  });
});

// DELETE - Remove item from cart
router.delete('/remove/:cartId', (req, res) => {
  const { cartId } = req.params;
  
  const query = 'DELETE FROM cart WHERE id = ?';
  
  db.query(query, [cartId], (err, result) => {
    if (err) {
      console.error('Error removing from cart:', err);
      return res.status(500).json({ success: false, error: 'Failed to remove from cart' });
    }
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, error: 'Cart item not found' });
    }
    
    res.json({ success: true, message: 'Item removed from cart' });
  });
});

// DELETE - Clear entire cart for a user
router.delete('/clear/:userId', (req, res) => {
  const { userId } = req.params;
  
  const query = 'DELETE FROM cart WHERE user_id = ?';
  
  db.query(query, [userId], (err, result) => {
    if (err) {
      console.error('Error clearing cart:', err);
      return res.status(500).json({ success: false, error: 'Failed to clear cart' });
    }
    
    res.json({ 
      success: true, 
      message: 'Cart cleared successfully',
      removed: result.affectedRows
    });
  });
});

module.exports = router;