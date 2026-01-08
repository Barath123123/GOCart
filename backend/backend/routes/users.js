// routes/users.js
const express = require('express');
const router = express.Router();
const db = require('../config/database');

// GET all users
router.get('/', (req, res) => {
  console.log('📥 GET /api/users - Fetching all users...');
  
  // ✅ FIXED: Include ALL user fields except password
  const query = `
    SELECT 
      id, 
      full_name, 
      email, 
      phone_number, 
      address, 
      date_of_birth, 
      profile_image, 
      status, 
      created_at 
    FROM users 
    ORDER BY id DESC
  `;
  
  db.query(query, (err, results) => {
    if (err) {
      console.error('❌ Database error:', err);
      return res.status(500).json({ 
        success: false, 
        error: 'Failed to fetch users',
        message: err.message 
      });
    }

    console.log(`✅ Found ${results.length} users`);
    console.log('Sample user data:', results[0]); // Log first user to verify fields
    
    res.json({ 
      success: true, 
      users: results 
    });
  });
});

module.exports = router;