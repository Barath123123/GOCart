const mysql = require('mysql2');
require('dotenv').config();

// Create connection pool
const connection = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'gocart',
  port: '3306',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

/* Promisify pool for async/await
const promisePool = pool.promise();

// Test database connection
const testConnection = async () => {
  try {
    const connection = await promisePool.getConnection();
    console.log('✅ MySQL Database connected successfully');
    connection.release();
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    process.exit(1);
  }
};

testConnection();

module.exports = promisePool; */

module.exports = connection;
