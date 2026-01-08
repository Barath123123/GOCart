const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const db = require('./config/database');

const app = express();
const PORT = process.env.PORT || 5000;

// create uploads dir
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

// middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5173'],
  credentials: true
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use('/uploads', express.static(uploadDir));

// create tables if not defined
const createProductsTable = `
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  category VARCHAR(255) NOT NULL,
  stock INT NOT NULL DEFAULT 0,
  description TEXT,
  image VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);`;

const createUsersTable = `
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  phone_number VARCHAR(20),
  address TEXT,
  date_of_birth DATE,
  profile_image VARCHAR(255),
  status ENUM('active','inactive') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);`;



// Initialize database - works with BOTH connection and pool
const initializeDatabase = () => {
  console.log('Initializing database...');

  // Create tables
  db.query(createProductsTable, (err) => {
    if (err) console.error('Error creating products table:', err);
    else console.log('✅ Products table ready');
  });

  db.query(createUsersTable, (err) => {
    if (err) console.error('Error creating users table:', err);
    else {
      console.log('✅ Users table ready');
      // insert sample users if empty
      const checkUsers = 'SELECT COUNT(*) as count FROM users';
      db.query(checkUsers, (err, results) => {
        if (!err && results[0].count === 0) {
          db.query('INSERT INTO users (name,email,password,status) VALUES ?', (err2) => {
            if (err2) console.error('Insert sample users error', err2);
            else console.log('✅ Inserted sample users');
          });
        }
      });
    }
  });

  
// Add cart table creation in initializeDatabase function:
const createCartTable = `
CREATE TABLE IF NOT EXISTS cart (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  UNIQUE KEY unique_user_product (user_id, product_id)
);`;

// In initializeDatabase() function, add:
db.query(createCartTable, (err) => {
  if (err) console.error('Error creating cart table:', err);
  else console.log('✅ Cart table ready');
});

// Mount cart routes (add this line with other routes):

  // products sample
  const checkProducts = 'SELECT COUNT(*) as count FROM products';
  db.query(checkProducts, (err, results) => {
    if (!err && results[0].count === 0) {
      
      db.query('INSERT INTO products (name, price, category, stock, description, image) VALUES ?', (err2) => {
        if (err2) console.error('Insert sample products error', err2);
        else console.log('✅ Inserted sample products');
      });
    }
  });
};

// Check if db has connect method (connection) or getConnection method (pool)
if (typeof db.connect === 'function') {
  // It's a regular connection
  db.connect((err) => {
    if (err) {
      console.error('❌ DB connection failed:', err.message);
      process.exit(1);
    }
    console.log('✅ Connected to MySQL Database');
    initializeDatabase();
  });
} else if (typeof db.getConnection === 'function') {
  // It's a pool
  db.getConnection((err, connection) => {
    if (err) {
      console.error('❌ DB connection failed:', err.message);
      process.exit(1);
    }
    console.log('✅ Connected to MySQL Database (Pool)');
    connection.release();
    initializeDatabase();
  });
} else {
  // Neither - something is wrong
  console.error('❌ Invalid database export. Check config/database.js');
  console.log('Current db object:', db);
  process.exit(1);
}

// routes

app.get('/', (req, res) => {
  res.json({ 
    success: true, 
    message: 'Admin Dashboard API running',
    endpoints: {
      auth: {
        register: 'POST /api/auth/register',
        login: 'POST /api/auth/login'
      },
      profile: {
        getProfile: 'GET /api/auth/users/:id',
        updateProfile: 'PUT /api/auth/users/:id',
        deleteProfileImage: 'DELETE /api/auth/users/:id/profile-image'
      },
      products: 'GET/POST/PUT/DELETE /api/products',
      users: 'GET/POST/PUT/DELETE /api/users',
      cart: 'GET/POST/PUT/DELETE /api/cart',
      orders: 'GET/POST/PUT/DELETE /api/orders',
      wishlist: 'GET/POST/DELETE /api/wishlist'
    }
  });
});

// Mount routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/users', require('./routes/users'));
app.use('/api/cart', require('./routes/cart'));
app.use('/api', require('./routes/orders')); // Order routes are prefixed in the router file
app.use('/api', require('./routes/wishlistRoutes'));
// In your server file (e.g., server.js or index.js)
const ratingsRoutes = require('./routes/ratings')(db);
app.use('/api/ratings', ratingsRoutes);

// dashboard stats route
app.get('/api/dashboard/stats', (req, res) => {
  const queries = {
    totalProducts: 'SELECT COUNT(*) as count FROM products',
    totalUsers: 'SELECT COUNT(*) as count FROM users',
    totalOrders: 'SELECT COUNT(*) as count FROM orders',
    totalRevenue: 'SELECT COALESCE(SUM(total),0) as total FROM orders WHERE status = "delivered"'
  };
  const stats = {};
  let completed = 0;
  let hasError = false;
  Object.keys(queries).forEach((key) => {
    db.query(queries[key], (err, results) => {
      if (err && !hasError) {
        hasError = true;
        console.error(`Error fetching ${key}`, err);
        return res.status(500).json({ success:false, error:'Failed to fetch stats' });
      }
      if (!hasError) {
        stats[key] = key === 'totalRevenue' ? (results[0].total || 0) : results[0].count;
        completed++;
        if (completed === Object.keys(queries).length) res.json({ success: true, stats });
      }
    });
  });
});

// error handler & 404
app.use((err, req, res, next) => {
  console.error('Error', err.stack || err);
  res.status(500).json({ success:false, error: 'Server error', message: err.message });
});
app.use((req, res) => res.status(404).json({ success:false, error:'Route not found', path: req.path }));

app.listen(PORT, () => {
  console.log('═══════════════════════════════════════');
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log('═══════════════════════════════════════');
});