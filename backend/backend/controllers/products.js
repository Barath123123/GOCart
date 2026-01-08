const db = require('../config/database');

exports.getAll = (req, res) => {
  const sql = 'SELECT * FROM products ORDER BY created_at DESC';
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ success:false, error: 'Failed to fetch products', details: err.message });
    res.json({ success: true, products: results });
  });
};

exports.getOne = (req, res) => {
  const sql = 'SELECT * FROM products WHERE id = ?';
  db.query(sql, [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ success:false, error: 'Failed to fetch product' });
    if (!results.length) return res.status(404).json({ success:false, error: 'Product not found' });
    res.json({ success: true, product: results[0] });
  });
};

exports.create = (req, res) => {
  const { name, price, category, stock, description } = req.body;
  if (!name || !price || !category) return res.status(400).json({ success:false, error: 'Missing required' });

  const imagePath = req.file ? `/uploads/${req.file.filename}` : null;
  const sql = 'INSERT INTO products (name, price, category, stock, description, image) VALUES (?, ?, ?, ?, ?, ?)';
  db.query(sql, [name, price, category, stock || 0, description || null, imagePath], (err, result) => {
    if (err) return res.status(500).json({ success:false, error: 'Failed to add product', details: err.message });
    res.status(201).json({ success: true, productId: result.insertId });
  });
};

exports.update = (req, res) => {
  const id = req.params.id;
  const { name, price, category, stock, description } = req.body;
  let sql = 'UPDATE products SET name = ?, price = ?, category = ?, stock = ?, description = ?';
  const params = [name, price, category, stock || 0, description || null];
  if (req.file) { sql += ', image = ?'; params.push(`/uploads/${req.file.filename}`); }
  sql += ' WHERE id = ?';
  params.push(id);
  db.query(sql, params, (err, result) => {
    if (err) return res.status(500).json({ success:false, error: 'Failed to update product' });
    if (result.affectedRows === 0) return res.status(404).json({ success:false, error: 'Product not found' });
    res.json({ success: true });
  });
};

exports.remove = (req, res) => {
  const sql = 'DELETE FROM products WHERE id = ?';
  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ success:false, error: 'Failed to delete product' });
    if (result.affectedRows === 0) return res.status(404).json({ success:false, error: 'Product not found' });
    res.json({ success: true });
  });
};
