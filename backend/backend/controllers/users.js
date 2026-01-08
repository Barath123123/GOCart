const db = require('../config/database');

exports.getAll = (req, res) => {
  db.query('SELECT id, name, email, status, created_at FROM users ORDER BY created_at DESC', (err, results) => {
    if (err) return res.status(500).json({ success:false, error: 'Failed to fetch users' });
    res.json({ success: true, users: results });
  });
};
