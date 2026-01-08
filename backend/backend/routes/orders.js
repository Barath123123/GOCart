// routes/orders.js

const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Helper function to promisify database queries
const query = (sql, params) => {
  return new Promise((resolve, reject) => {
    db.query(sql, params, (err, results) => {
      if (err) reject(err);
      else resolve(results);
    });
  });
};

// Helper to get connection if using pool
const getConnection = () => {
  return new Promise((resolve, reject) => {
    if (typeof db.getConnection === 'function') {
      db.getConnection((err, connection) => {
        if (err) reject(err);
        else resolve(connection);
      });
    } else {
      // If not using pool, return db itself
      resolve(db);
    }
  });
};

// Helper to promisify connection queries
const connectionQuery = (connection, sql, params) => {
  return new Promise((resolve, reject) => {
    connection.query(sql, params, (err, results) => {
      if (err) reject(err);
      else resolve(results);
    });
  });
};

// ==================== ORDER ROUTES ====================

// Create new order (Checkout)
router.post('/orders/create', async (req, res) => {
  const { userId, items, total } = req.body;

  console.log('Creating order for user:', userId);
  console.log('Items:', items);
  console.log('Total:', total);

  if (!userId || !items || items.length === 0 || !total) {
    return res.json({ success: false, message: 'Invalid order data' });
  }

  let connection;
  let isPool = typeof db.getConnection === 'function';

  try {
    // Get connection
    connection = await getConnection();

    // Begin transaction
    if (isPool) {
      await connectionQuery(connection, 'START TRANSACTION', []);
    } else {
      await query('START TRANSACTION', []);
    }

    // Create order
    const orderQuery = 'INSERT INTO orders (user_id, total, status) VALUES (?, ?, ?)';
    const orderResult = isPool 
      ? await connectionQuery(connection, orderQuery, [userId, total, 'pending'])
      : await query(orderQuery, [userId, total, 'pending']);

    const orderId = orderResult.insertId;
    console.log('Order created with ID:', orderId);

    // Insert order items
    for (const item of items) {
      const itemQuery = `INSERT INTO order_items (order_id, product_id, name, price, quantity, subtotal, image) 
         VALUES (?, ?, ?, ?, ?, ?, ?)`;
      
      if (isPool) {
        await connectionQuery(connection, itemQuery, [
          orderId,
          item.product_id,
          item.name,
          item.price,
          item.quantity,
          item.subtotal,
          item.image || null
        ]);
      } else {
        await query(itemQuery, [
          orderId,
          item.product_id,
          item.name,
          item.price,
          item.quantity,
          item.subtotal,
          item.image || null
        ]);
      }

      // Update product stock
      const stockQuery = 'UPDATE products SET stock = stock - ? WHERE id = ?';
      if (isPool) {
        await connectionQuery(connection, stockQuery, [item.quantity, item.product_id]);
      } else {
        await query(stockQuery, [item.quantity, item.product_id]);
      }
    }

    // Clear user's cart
    const clearCartQuery = 'DELETE FROM cart WHERE user_id = ?';
    if (isPool) {
      await connectionQuery(connection, clearCartQuery, [userId]);
    } else {
      await query(clearCartQuery, [userId]);
    }

    // Commit transaction
    if (isPool) {
      await connectionQuery(connection, 'COMMIT', []);
    } else {
      await query('COMMIT', []);
    }
    
    console.log('Order committed successfully');

    res.json({
      success: true,
      message: 'Order placed successfully',
      orderId: orderId
    });

  } catch (error) {
    // Rollback on error
    try {
      if (isPool && connection) {
        await connectionQuery(connection, 'ROLLBACK', []);
      } else {
        await query('ROLLBACK', []);
      }
    } catch (rollbackError) {
      console.error('Rollback error:', rollbackError);
    }
    
    console.error('Checkout error:', error);
    res.json({ success: false, message: 'Order creation failed', error: error.message });
  } finally {
    if (isPool && connection && typeof connection.release === 'function') {
      connection.release();
    }
  }
});

// Get user's orders
router.get('/orders/:userId', async (req, res) => {
  const { userId } = req.params;

  try {
    // Get all orders for the user
    const ordersQuery = `SELECT id, user_id, total, status, created_at, updated_at 
       FROM orders 
       WHERE user_id = ? 
       ORDER BY created_at DESC`;
    
    const orders = await query(ordersQuery, [userId]);

    console.log(`Found ${orders.length} orders for user ${userId}`);

    // Get order items for each order
    for (let order of orders) {
      const itemsQuery = `SELECT product_id, name, price, quantity, subtotal, image 
         FROM order_items 
         WHERE order_id = ?`;
      
      const items = await query(itemsQuery, [order.id]);
      order.items = items;
    }

    res.json({
      success: true,
      orders: orders
    });

  } catch (error) {
    console.error('Error fetching orders:', error);
    res.json({ success: false, message: 'Failed to load orders', error: error.message });
  }
});

// Get single order details
router.get('/orders/detail/:orderId', async (req, res) => {
  const { orderId } = req.params;

  try {
    // Get order
    const orderQuery = `SELECT o.*, u.full_name as user_name, u.email 
       FROM orders o 
       JOIN users u ON o.user_id = u.id 
       WHERE o.id = ?`;
    
    const orders = await query(orderQuery, [orderId]);

    if (orders.length === 0) {
      return res.json({ success: false, message: 'Order not found' });
    }

    const order = orders[0];

    // Get order items
    const itemsQuery = `SELECT product_id, name, price, quantity, subtotal, image 
       FROM order_items 
       WHERE order_id = ?`;
    
    const items = await query(itemsQuery, [orderId]);
    order.items = items;

    res.json({
      success: true,
      order: order
    });

  } catch (error) {
    console.error('Error fetching order details:', error);
    res.json({ success: false, message: 'Failed to load order', error: error.message });
  }
});

// Update order status (Admin)
router.put('/orders/update-status/:orderId', async (req, res) => {
  const { orderId } = req.params;
  const { status } = req.body;

  const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
  
  if (!validStatuses.includes(status)) {
    return res.json({ success: false, message: 'Invalid status' });
  }

  try {
    const updateQuery = 'UPDATE orders SET status = ?, updated_at = NOW() WHERE id = ?';
    await query(updateQuery, [status, orderId]);

    console.log(`Order ${orderId} status updated to ${status}`);

    res.json({
      success: true,
      message: 'Order status updated successfully'
    });

  } catch (error) {
    console.error('Error updating order status:', error);
    res.json({ success: false, message: 'Failed to update order status', error: error.message });
  }
});

// Cancel order
router.delete('/orders/cancel/:orderId', async (req, res) => {
  const { orderId } = req.params;

  let connection;
  let isPool = typeof db.getConnection === 'function';

  try {
    // Get connection
    connection = await getConnection();

    // Begin transaction
    if (isPool) {
      await connectionQuery(connection, 'START TRANSACTION', []);
    } else {
      await query('START TRANSACTION', []);
    }

    // Get order details
    const orderQuery = 'SELECT * FROM orders WHERE id = ?';
    const orders = isPool 
      ? await connectionQuery(connection, orderQuery, [orderId])
      : await query(orderQuery, [orderId]);

    if (orders.length === 0) {
      if (isPool) {
        await connectionQuery(connection, 'ROLLBACK', []);
      } else {
        await query('ROLLBACK', []);
      }
      return res.json({ success: false, message: 'Order not found' });
    }

    const order = orders[0];

    // Only allow cancellation if order is pending
    if (order.status !== 'pending') {
      if (isPool) {
        await connectionQuery(connection, 'ROLLBACK', []);
      } else {
        await query('ROLLBACK', []);
      }
      return res.json({ 
        success: false, 
        message: 'Only pending orders can be cancelled' 
      });
    }

    // Get order items
    const itemsQuery = 'SELECT product_id, quantity FROM order_items WHERE order_id = ?';
    const items = isPool 
      ? await connectionQuery(connection, itemsQuery, [orderId])
      : await query(itemsQuery, [orderId]);

    // Restore product stock
    for (const item of items) {
      const stockQuery = 'UPDATE products SET stock = stock + ? WHERE id = ?';
      if (isPool) {
        await connectionQuery(connection, stockQuery, [item.quantity, item.product_id]);
      } else {
        await query(stockQuery, [item.quantity, item.product_id]);
      }
    }

    // Update order status
    const updateQuery = 'UPDATE orders SET status = ?, updated_at = NOW() WHERE id = ?';
    if (isPool) {
      await connectionQuery(connection, updateQuery, ['cancelled', orderId]);
    } else {
      await query(updateQuery, ['cancelled', orderId]);
    }

    // Commit transaction
    if (isPool) {
      await connectionQuery(connection, 'COMMIT', []);
    } else {
      await query('COMMIT', []);
    }
    
    console.log(`Order ${orderId} cancelled successfully`);

    res.json({
      success: true,
      message: 'Order cancelled successfully'
    });

  } catch (error) {
    // Rollback on error
    try {
      if (isPool && connection) {
        await connectionQuery(connection, 'ROLLBACK', []);
      } else {
        await query('ROLLBACK', []);
      }
    } catch (rollbackError) {
      console.error('Rollback error:', rollbackError);
    }
    
    console.error('Error cancelling order:', error);
    res.json({ success: false, message: 'Failed to cancel order', error: error.message });
  } finally {
    if (isPool && connection && typeof connection.release === 'function') {
      connection.release();
    }
  }
});

// Get all orders (Admin)
router.get('/admin/orders', async (req, res) => {
  try {
    const ordersQuery = `SELECT o.*, u.full_name as user_name, u.email 
       FROM orders o 
       JOIN users u ON o.user_id = u.id 
       ORDER BY o.created_at DESC`;
    
    const orders = await query(ordersQuery, []);

    console.log(`Found ${orders.length} total orders`);

    // Get items for each order
    for (let order of orders) {
      const itemsQuery = `SELECT product_id, name, price, quantity, subtotal, image 
         FROM order_items 
         WHERE order_id = ?`;
      
      const items = await query(itemsQuery, [order.id]);
      order.items = items;
    }

    res.json({
      success: true,
      orders: orders
    });

  } catch (error) {
    console.error('Error fetching all orders:', error);
    res.json({ success: false, message: 'Failed to load orders', error: error.message });
  }
});

module.exports = router;