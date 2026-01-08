const db = require('../config/database');

exports.getAll = (req, res) => {
  db.query('SELECT * FROM orders ORDER BY created_at DESC', (err, results) => {
    if (err) return res.status(500).json({ success:false, error: 'Failed to fetch orders' });
    res.json({ success: true, orders: results });
  });
};

exports.create = (req, res) => {
  const { user_id, customer_name, total, status } = req.body;
  if (!customer_name || !total) return res.status(400).json({ success:false, error:'Missing required' });
  const sql = 'INSERT INTO orders (user_id, customer_name, total, status) VALUES (?, ?, ?, ?)';
  db.query(sql, [user_id || null, customer_name, total, status || 'pending'], (err, result) => {
    if (err) return res.status(500).json({ success:false, error:'Failed to add order' });
    res.status(201).json({ success:true, orderId: result.insertId });
  });
};

exports.updateStatus = (req, res) => {
  const sql = 'UPDATE orders SET status = ? WHERE id = ?';
  db.query(sql, [req.body.status, req.params.id], (err, result) => {
    if (err) return res.status(500).json({ success:false, error:'Failed to update order' });
    res.json({ success:true });
  });
};
