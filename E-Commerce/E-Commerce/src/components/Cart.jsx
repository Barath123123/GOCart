import React, { useState, useEffect } from 'react';
import { ShoppingCart, Trash2, Plus, Minus, ArrowLeft, CreditCard, Package, CheckCircle, Clock, Truck, X } from 'lucide-react';
import './Cart.css';
const API_URL = 'http://localhost:5000/api';

const Cart = () => {
  const [view, setView] = useState('cart');
  const [cartItems, setCartItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [total, setTotal] = useState(0);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [lastOrderId, setLastOrderId] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    
    if (!userData) {
      alert('Please login first');
      return;
    }
    
    try {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);
      loadCart(parsedUser.id);
      loadOrders(parsedUser.id);
    } catch (error) {
      console.error('Error parsing user data:', error);
    }
  }, []);

  const loadCart = async (userId) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/cart/${userId}`);
      const data = await response.json();
      
      if (data.success) {
        setCartItems(data.cart);
        setTotal(parseFloat(data.total));
      }
    } catch (error) {
      console.error('Error loading cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadOrders = async (userId) => {
    try {
      const response = await fetch(`${API_URL}/orders/${userId}`);
      const data = await response.json();
      
      if (data.success) {
        setOrders(data.orders);
      }
    } catch (error) {
      console.error('Error loading orders:', error);
    }
  };

  const updateQuantity = async (cartId, newQuantity) => {
    if (newQuantity < 1) return;
    
    try {
      const response = await fetch(`${API_URL}/cart/update/${cartId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ quantity: newQuantity })
      });

      const data = await response.json();

      if (data.success) {
        loadCart(user.id);
      }
    } catch (error) {
      console.error('Error updating quantity:', error);
    }
  };

  const removeItem = async (cartId) => {
    if (!window.confirm('Remove this item from cart?')) return;
    
    try {
      const response = await fetch(`${API_URL}/cart/remove/${cartId}`, {
        method: 'DELETE'
      });

      const data = await response.json();

      if (data.success) {
        loadCart(user.id);
      }
    } catch (error) {
      console.error('Error removing item:', error);
    }
  };

  const clearCart = async () => {
    if (!window.confirm('Clear all items from cart?')) return;
    
    try {
      const response = await fetch(`${API_URL}/cart/clear/${user.id}`, {
        method: 'DELETE'
      });

      const data = await response.json();

      if (data.success) {
        setCartItems([]);
        setTotal(0);
      }
    } catch (error) {
      console.error('Error clearing cart:', error);
    }
  };

  const handleCheckout = async () => {
    if (cartItems.length === 0) return;

    setCheckoutLoading(true);
    try {
      const response = await fetch(`${API_URL}/orders/create`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: user.id,
          items: cartItems,
          total: total
        })
      });

      const data = await response.json();

      if (data.success) {
        setLastOrderId(data.orderId);
        setShowSuccessModal(true);
        setCartItems([]);
        setTotal(0);
        loadOrders(user.id);
      } else {
        alert(data.message || 'Checkout failed. Please try again.');
      }
    } catch (error) {
      console.error('Error during checkout:', error);
      alert('An error occurred during checkout. Please try again.');
    } finally {
      setCheckoutLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <Clock size={16} />;
      case 'processing':
        return <Package size={16} />;
      case 'shipped':
        return <Truck size={16} />;
      case 'delivered':
        return <CheckCircle size={16} />;
      default:
        return <Clock size={16} />;
    }
  };

  const getStatusClass = (status) => {
    return `order-status status-${status}`;
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-content">
            <div className="logo">
              <h1>gocart.</h1>
            </div>
            
            <div className="nav-buttons">
              <button 
                className={`nav-btn ${view === 'cart' ? 'active' : ''}`}
                onClick={() => setView('cart')}
              >
                <ShoppingCart size={18} />
                <span>Cart ({cartItems.length})</span>
              </button>
              <button 
                className={`nav-btn ${view === 'orders' ? 'active' : ''}`}
                onClick={() => setView('orders')}
              >
                <Package size={18} />
                <span>My Orders ({orders.length})</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {view === 'cart' ? (
        <>
          <div className="cart-header">
            <h1>Shopping Cart</h1>
            <p>{cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart</p>
          </div>

          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-cart-icon">🛒</div>
              <h2>Your cart is empty</h2>
              <p>Add some products to get started!</p>
            </div>
          ) : (
            <div className="cart-content">
              <div className="cart-items">
                {cartItems.map((item) => (
                  <div key={item.cart_id} className="cart-item">
                    {item.image ? (
                      <img
                        src={`http://localhost:5000${item.image}`}
                        alt={item.name}
                        className="item-image"
                      />
                    ) : (
                      <div className="item-image" style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '2rem'
                      }}>
                        📦
                      </div>
                    )}

                    <div className="item-details">
                      <div className="item-category">{item.category}</div>
                      <div className="item-name">{item.name}</div>
                      <div className="item-price">${parseFloat(item.price).toFixed(2)} each</div>
                      <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                        Subtotal: <strong>${parseFloat(item.subtotal).toFixed(2)}</strong>
                      </div>
                    </div>

                    <div className="item-actions">
                      <div className="quantity-controls">
                        <button
                          className="quantity-btn"
                          onClick={() => updateQuantity(item.cart_id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                        >
                          <Minus size={16} />
                        </button>
                        <span className="quantity-value">{item.quantity}</span>
                        <button
                          className="quantity-btn"
                          onClick={() => updateQuantity(item.cart_id, item.quantity + 1)}
                          disabled={item.quantity >= item.stock}
                        >
                          <Plus size={16} />
                        </button>
                      </div>

                      <button
                        className="remove-btn"
                        onClick={() => removeItem(item.cart_id)}
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="cart-summary">
                <h2 className="summary-title">Order Summary</h2>
                
                <div className="summary-row">
                  <span className="summary-label">Items ({cartItems.length})</span>
                  <span className="summary-value">${total.toFixed(2)}</span>
                </div>
                
                <div className="summary-row">
                  <span className="summary-label">Shipping</span>
                  <span className="summary-value">Free</span>
                </div>
                
                <div className="summary-row">
                  <span className="summary-label">Tax</span>
                  <span className="summary-value">$0.00</span>
                </div>
                
                <div className="summary-total">
                  <span className="total-label">Total</span>
                  <span className="total-value">${total.toFixed(2)}</span>
                </div>

                <button 
                  className="checkout-btn" 
                  onClick={handleCheckout}
                  disabled={checkoutLoading}
                >
                  <CreditCard size={20} />
                  {checkoutLoading ? 'Processing Order...' : 'Proceed to Checkout'}
                </button>

                <button className="clear-cart-btn" onClick={clearCart}>
                  Clear Cart
                </button>
              </div>
            </div>
          )}
        </>
      ) : (
        <>
          <div className="cart-header">
            <h1>My Orders</h1>
            <p>{orders.length} {orders.length === 1 ? 'order' : 'orders'} total</p>
          </div>

          <div className="orders-container">
            {orders.length === 0 ? (
              <div className="empty-cart">
                <div className="empty-cart-icon">📦</div>
                <h2>No orders yet</h2>
                <p>Your order history will appear here</p>
                <button className="shop-now-btn" onClick={() => setView('cart')}>
                  Go to Cart
                </button>
              </div>
            ) : (
              orders.map((order) => (
                <div key={order.id} className="order-card">
                  <div className="order-header">
                    <div className="order-info">
                      <div className="order-id">Order #{order.id}</div>
                      <div className="order-date">
                        {new Date(order.created_at).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </div>
                    </div>
                    <div className={getStatusClass(order.status)}>
                      {getStatusIcon(order.status)}
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </div>
                  </div>

                  <div className="order-items">
                    {order.items.map((item, index) => (
                      <div key={index} className="order-item">
                        {item.image ? (
                          <img
                            src={`http://localhost:5000${item.image}`}
                            alt={item.name}
                            className="order-item-image"
                          />
                        ) : (
                          <div className="order-item-image" style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '1.5rem'
                          }}>
                            📦
                          </div>
                        )}
                        <div className="order-item-details">
                          <div className="order-item-name">{item.name}</div>
                          <div className="order-item-quantity">
                            Quantity: {item.quantity} × ${parseFloat(item.price).toFixed(2)}
                          </div>
                        </div>
                        <div className="order-item-price">
                          ${parseFloat(item.subtotal).toFixed(2)}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="order-footer">
                    <div className="order-total">
                      Order Total: <span className="order-total-value">${parseFloat(order.total).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </>
      )}

      {showSuccessModal && (
        <div className="modal-overlay" onClick={() => setShowSuccessModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowSuccessModal(false)}>
              <X size={18} />
            </button>
            <div className="modal-success">
              <div className="modal-icon">
                <CheckCircle size={40} color="white" />
              </div>
              <h2 className="modal-title">Order Placed Successfully!</h2>
              <p className="modal-message">
                Thank you for your purchase. Your order has been received and is being processed.
              </p>
              <div className="modal-order-id">
                <strong>Order ID:</strong> #{lastOrderId}
              </div>
              <div className="modal-buttons">
                <button 
                  className="modal-btn modal-btn-secondary"
                  onClick={() => setShowSuccessModal(false)}
                >
                  Continue Shopping
                </button>
                <button 
                  className="modal-btn modal-btn-primary"
                  onClick={() => {
                    setShowSuccessModal(false);
                    setView('orders');
                  }}
                >
                  View Orders
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;