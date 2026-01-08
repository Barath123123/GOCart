import React, { useState, useEffect } from 'react';
import { ShoppingCart, Heart, Trash2, X, ArrowLeft } from 'lucide-react';
import { Link, useNavigate } from "react-router-dom";

const API_URL = 'http://localhost:5000/api';

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
  
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  
  body {
    font-family: 'Inter', sans-serif;
    background: #f9fafb;
  }
  
  .wishlist-container {
    min-height: 100vh;
    background: linear-gradient(to bottom, #f9fafb, #f3f4f6);
  }
  
  /* Navbar Styles */
  .navbar {
    background: white;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    padding: 0.75rem 1rem;
    position: sticky;
    top: 0;
    z-index: 100;
  }
  
  .nav-container {
    max-width: 1280px;
    margin: 0 auto;
  }
  
  .nav-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  
  .logo h1 {
    font-size: 1.5rem;
    font-weight: 700;
    color: #059669;
    cursor: pointer;
  }
  
  .nav-links {
    display: none;
    gap: 2rem;
  }
  
  @media (min-width: 768px) {
    .nav-links {
      display: flex;
    }
  }
  
  .nav-links a {
    color: #374151;
    text-decoration: none;
    font-weight: 500;
    transition: color 0.2s;
  }
  
  .nav-links a:hover,
  .nav-links a.active {
    color: #059669;
  }
  
  .nav-actions {
    display: flex;
    align-items: center;
    gap: 1rem;
  }
  
  .icon-button {
    position: relative;
    background: transparent;
    border: none;
    cursor: pointer;
    transition: all 0.2s;
    padding: 0.5rem;
    border-radius: 0.5rem;
  }
  
  .icon-button:hover {
    background: #f3f4f6;
    color: #059669;
  }

  .icon-button.wishlist-btn:hover {
    color: #ef4444;
  }
  
  .icon-badge {
    position: absolute;
    top: -0.25rem;
    right: -0.25rem;
    background: #ef4444;
    color: white;
    font-size: 0.7rem;
    min-width: 1.125rem;
    height: 1.125rem;
    padding: 0 0.25rem;
    border-radius: 9999px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
  }

  .icon-badge.wishlist-badge {
    background: #ec4899;
  }
  
  .login-button {
    background: #4f46e5;
    color: white;
    padding: 0.5rem 1.5rem;
    border-radius: 9999px;
    font-weight: 600;
    border: none;
    cursor: pointer;
    transition: all 0.2s;
  }
  
  .login-button:hover {
    background: #4338ca;
  }
  
  /* Wishlist Header */
  .wishlist-header {
    background: linear-gradient(135deg, #ec4899 0%, #f43f5e 100%);
    color: white;
    padding: 3rem 1rem;
    text-align: center;
  }
  
  .wishlist-header h1 {
    font-size: 3rem;
    font-weight: 800;
    margin-bottom: 0.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1rem;
  }
  
  .wishlist-header p {
    font-size: 1.125rem;
    opacity: 0.9;
  }
  
  /* Wishlist Content */
  .wishlist-content {
    max-width: 1280px;
    margin: 0 auto;
    padding: 2rem 1rem;
  }
  
  .back-button {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    color: #6b7280;
    text-decoration: none;
    font-weight: 500;
    margin-bottom: 1.5rem;
    transition: color 0.2s;
  }
  
  .back-button:hover {
    color: #059669;
  }
  
  .wishlist-stats {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: white;
    padding: 1.5rem;
    border-radius: 1rem;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    margin-bottom: 2rem;
  }
  
  .stats-info h2 {
    font-size: 1.5rem;
    font-weight: 700;
    color: #1f2937;
    margin-bottom: 0.25rem;
  }
  
  .stats-info p {
    color: #6b7280;
    font-size: 0.875rem;
  }
  
  .clear-all-button {
    background: #ef4444;
    color: white;
    padding: 0.75rem 1.5rem;
    border-radius: 0.75rem;
    font-weight: 600;
    border: none;
    cursor: pointer;
    transition: all 0.2s;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  
  .clear-all-button:hover {
    background: #dc2626;
    transform: translateY(-2px);
  }
  
  .clear-all-button:disabled {
    background: #9ca3af;
    cursor: not-allowed;
    transform: none;
  }
  
  /* Wishlist Grid */
  .wishlist-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 2rem;
  }
  
  .wishlist-card {
    background: white;
    border-radius: 1rem;
    overflow: hidden;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    transition: all 0.3s;
    position: relative;
  }
  
  .wishlist-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
  }
  
  .remove-button {
    position: absolute;
    top: 1rem;
    right: 1rem;
    background: white;
    border: none;
    padding: 0.5rem;
    border-radius: 9999px;
    cursor: pointer;
    transition: all 0.2s;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    z-index: 10;
  }
  
  .remove-button:hover {
    background: #fee2e2;
    color: #ef4444;
    transform: scale(1.1);
  }
  
  .product-image-container {
    position: relative;
    width: 100%;
    height: 280px;
    background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%);
    overflow: hidden;
  }
  
  .product-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .product-badge {
    position: absolute;
    top: 1rem;
    left: 1rem;
    background: #ef4444;
    color: white;
    padding: 0.25rem 0.75rem;
    border-radius: 9999px;
    font-size: 0.75rem;
    font-weight: 700;
  }
  
  .product-badge.low-stock {
    background: #f59e0b;
  }
  
  .product-badge.in-stock {
    background: #10b981;
  }
  
  .product-info {
    padding: 1.5rem;
  }
  
  .product-category {
    font-size: 0.75rem;
    color: #6b7280;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 0.5rem;
  }
  
  .product-name {
    font-size: 1.125rem;
    font-weight: 700;
    color: #1f2937;
    margin-bottom: 0.5rem;
  }
  
  .product-description {
    font-size: 0.875rem;
    color: #6b7280;
    margin-bottom: 1rem;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  
  .product-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 1rem;
  }
  
  .product-price {
    font-size: 1.5rem;
    font-weight: 800;
    color: #059669;
  }
  
  .stock-info {
    font-size: 0.75rem;
    font-weight: 600;
  }
  
  .stock-info.in-stock {
    color: #059669;
  }
  
  .stock-info.low-stock {
    color: #f59e0b;
  }
  
  .stock-info.out-of-stock {
    color: #ef4444;
  }
  
  .add-to-cart-button {
    background: #4f46e5;
    color: white;
    border: none;
    padding: 0.75rem 1.5rem;
    border-radius: 0.75rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s;
    width: 100%;
    margin-top: 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
  }
  
  .add-to-cart-button:hover {
    background: #4338ca;
  }
  
  .add-to-cart-button:disabled {
    background: #9ca3af;
    cursor: not-allowed;
  }
  
  /* Loading State */
  .loading-container {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 400px;
  }
  
  .loading-spinner {
    width: 60px;
    height: 60px;
    border: 4px solid #e5e7eb;
    border-top-color: #ec4899;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }
  
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
  
  /* Empty State */
  .empty-state {
    text-align: center;
    padding: 4rem 1rem;
    background: white;
    border-radius: 1rem;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  }
  
  .empty-state-icon {
    font-size: 5rem;
    margin-bottom: 1.5rem;
    animation: float 3s ease-in-out infinite;
  }
  
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-20px); }
  }
  
  .empty-state h3 {
    font-size: 1.875rem;
    font-weight: 700;
    color: #1f2937;
    margin-bottom: 0.75rem;
  }
  
  .empty-state p {
    color: #6b7280;
    font-size: 1.125rem;
    margin-bottom: 2rem;
  }
  
  .shop-now-button {
    background: linear-gradient(135deg, #ec4899 0%, #f43f5e 100%);
    color: white;
    padding: 1rem 2.5rem;
    border-radius: 9999px;
    font-weight: 700;
    border: none;
    cursor: pointer;
    transition: all 0.2s;
    font-size: 1rem;
  }
  
  .shop-now-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(236, 72, 153, 0.3);
  }
  
  /* Success Message */
  .success-message {
    position: fixed;
    top: 5rem;
    right: 1rem;
    background: #10b981;
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 0.75rem;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
    z-index: 1000;
    animation: slideIn 0.3s ease-out;
  }

  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  /* Responsive */
  @media (max-width: 768px) {
    .wishlist-header h1 {
      font-size: 2rem;
    }
    
    .wishlist-stats {
      flex-direction: column;
      gap: 1rem;
      text-align: center;
    }
    
    .clear-all-button {
      width: 100%;
      justify-content: center;
    }
    
    .wishlist-grid {
      grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
      gap: 1.5rem;
    }
  }
`;

const Wishlist = () => {
  const navigate = useNavigate();
  const [wishlistItems, setWishlistItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Check authentication and load data
  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (!token || !userData) {
      navigate('/login');
      return;
    }

    try {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);
      loadWishlist(parsedUser.id);
      loadCartCount(parsedUser.id);
    } catch (error) {
      console.error('Error parsing user data:', error);
      navigate('/login');
    }
  }, [navigate]);

  // Load wishlist
  const loadWishlist = async (userId) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/wishlist/${userId}`);
      const data = await response.json();
      
      if (data.success) {
        setWishlistItems(data.wishlist);
        setWishlistCount(data.wishlist.length);
      }
    } catch (error) {
      console.error('Error loading wishlist:', error);
    } finally {
      setLoading(false);
    }
  };

  // Load cart count
  const loadCartCount = async (userId) => {
    try {
      const response = await fetch(`${API_URL}/cart/${userId}`);
      const data = await response.json();
      if (data.success) {
        setCartCount(data.count);
      }
    } catch (error) {
      console.error('Error loading cart count:', error);
    }
  };

  const showSuccessMessage = (message) => {
    setSuccessMessage(message);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  // Remove from wishlist
  const handleRemoveFromWishlist = async (productId, productName) => {
    try {
      const response = await fetch(`${API_URL}/wishlist/remove`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user_id: user.id,
          product_id: productId
        })
      });

      const data = await response.json();

      if (data.success) {
        setWishlistItems(prev => prev.filter(item => item.product_id !== productId));
        setWishlistCount(prev => prev - 1);
        showSuccessMessage(`${productName} removed from wishlist`);
      } else {
        alert('Failed to remove from wishlist');
      }
    } catch (error) {
      console.error('Error removing from wishlist:', error);
      alert('Error removing from wishlist');
    }
  };

  // Clear all wishlist
  const handleClearWishlist = async () => {
    if (!window.confirm('Are you sure you want to clear your entire wishlist?')) {
      return;
    }

    try {
      // Remove all items one by one
      for (const item of wishlistItems) {
        await fetch(`${API_URL}/wishlist/remove`, {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            user_id: user.id,
            product_id: item.product_id
          })
        });
      }

      setWishlistItems([]);
      setWishlistCount(0);
      showSuccessMessage('Wishlist cleared successfully');
    } catch (error) {
      console.error('Error clearing wishlist:', error);
      alert('Error clearing wishlist');
    }
  };

  // Add to cart
  const handleAddToCart = async (product) => {
    try {
      const response = await fetch(`${API_URL}/cart/add`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user_id: user.id,
          product_id: product.product_id,
          quantity: 1
        })
      });

      const data = await response.json();

      if (data.success) {
        showSuccessMessage(`${product.name} added to cart!`);
        loadCartCount(user.id);
        // Optionally remove from wishlist after adding to cart
        // handleRemoveFromWishlist(product.product_id, product.name);
      } else {
        alert('Failed to add to cart: ' + data.error);
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert('Error adding to cart');
    }
  };

  const getStockStatus = (stock) => {
    if (stock === 0) return { text: 'Out of Stock', class: 'out-of-stock' };
    if (stock <= 20) return { text: `Only ${stock} left`, class: 'low-stock' };
    return { text: 'In Stock', class: 'in-stock' };
  };

  return (
    <>
      <style>{styles}</style>
      <div className="wishlist-container">
        {/* Success Message */}
        {showSuccess && (
          <div className="success-message">
            ✓ {successMessage}
          </div>
        )}

        {/* Navigation */}
        <nav className="navbar">
          <div className="nav-container">
            <div className="nav-content">
              <div className="logo" onClick={() => navigate('/')}>
                <h1>gocart.</h1>
              </div>
              
              <div className="nav-links">
                <Link to="/home">Home</Link>
                <Link to="/shop">Shop</Link>
                <Link to="/about">About</Link>
                <a href="/contact">Contact</a>
              </div>

              <div className="nav-actions">
                <button className="icon-button wishlist-btn" onClick={() => navigate('/wishlist')}>
                  <Heart size={24} />
                  {wishlistCount > 0 && (
                    <span className="icon-badge wishlist-badge">{wishlistCount}</span>
                  )}
                </button>

                <button className="icon-button" onClick={() => navigate('/cart')}>
                  <ShoppingCart size={24} />
                  {cartCount > 0 && (
                    <span className="icon-badge">{cartCount}</span>
                  )}
                </button>

                {user && (
                  <span style={{fontWeight: 600, color: '#374151'}}>
                    Hi, {user.full_name}
                  </span>
                )}
              </div>
            </div>
          </div>
        </nav>

        {/* Wishlist Header */}
        <div className="wishlist-header">
          <h1>
            <Heart size={48} fill="white" />
            My Wishlist
          </h1>
          <p>Your favorite products in one place</p>
        </div>

        {/* Wishlist Content */}
        <div className="wishlist-content">
          <Link to="/shop" className="back-button">
            <ArrowLeft size={20} />
            Continue Shopping
          </Link>

          {loading ? (
            <div className="loading-container">
              <div className="loading-spinner"></div>
            </div>
          ) : wishlistItems.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">💝</div>
              <h3>Your Wishlist is Empty</h3>
              <p>Start adding products you love to your wishlist!</p>
              <button className="shop-now-button" onClick={() => navigate('/shop')}>
                Start Shopping
              </button>
            </div>
          ) : (
            <>
              {/* Wishlist Stats */}
              <div className="wishlist-stats">
                <div className="stats-info">
                  <h2>{wishlistItems.length} {wishlistItems.length === 1 ? 'Item' : 'Items'}</h2>
                  <p>in your wishlist</p>
                </div>
                <button 
                  className="clear-all-button"
                  onClick={handleClearWishlist}
                >
                  <Trash2 size={18} />
                  Clear All
                </button>
              </div>

              {/* Wishlist Grid */}
              <div className="wishlist-grid">
                {wishlistItems.map((item) => {
                  const stockStatus = getStockStatus(item.stock);
                  
                  return (
                    <div key={item.product_id} className="wishlist-card">
                      <button 
                        className="remove-button"
                        onClick={() => handleRemoveFromWishlist(item.product_id, item.name)}
                        title="Remove from wishlist"
                      >
                        <X size={20} />
                      </button>

                      <div className="product-image-container">
                        {item.stock <= 20 && item.stock > 0 && (
                          <div className="product-badge low-stock">Low Stock</div>
                        )}
                        {item.stock === 0 && (
                          <div className="product-badge">Sold Out</div>
                        )}
                        {item.stock > 20 && (
                          <div className="product-badge in-stock">In Stock</div>
                        )}

                        {item.image ? (
                          <img
                            src={`http://localhost:5000${item.image}`}
                            alt={item.name}
                            className="product-image"
                          />
                        ) : (
                          <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            height: '100%',
                            fontSize: '4rem'
                          }}>
                            📦
                          </div>
                        )}
                      </div>

                      <div className="product-info">
                        <div className="product-category">{item.category}</div>
                        <h3 className="product-name">{item.name}</h3>
                        {item.description && (
                          <p className="product-description">{item.description}</p>
                        )}

                        <div className="product-footer">
                          <div className="product-price">
                            ${parseFloat(item.price).toFixed(2)}
                          </div>
                          <div className={`stock-info ${stockStatus.class}`}>
                            {stockStatus.text}
                          </div>
                        </div>

                        <button
                          className="add-to-cart-button"
                          onClick={() => handleAddToCart(item)}
                          disabled={item.stock === 0}
                        >
                          <ShoppingCart size={18} />
                          {item.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default Wishlist;