import React, { useState, useEffect } from 'react';
import { ShoppingCart, Search, Heart, Star } from 'lucide-react';
import { Link, useNavigate } from "react-router-dom";

const API_URL = 'http://localhost:5000/api';

/* ---------------- STAR COMPONENT ---------------- */
const StarRating = ({ value, onRate }) => {
  const [hoverValue, setHoverValue] = useState(0);
  
  return (
    <div style={{ display: "flex", gap: "4px", marginTop: "6px" }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={18}
          onClick={(e) => {
            e.stopPropagation();
            onRate(star);
          }}
          onMouseEnter={() => setHoverValue(star)}
          onMouseLeave={() => setHoverValue(0)}
          style={{
            cursor: "pointer",
            fill: star <= (hoverValue || value) ? "#facc15" : "none",
            color: "#facc15",
            transition: "all 0.2s"
          }}
        />
      ))}
    </div>
  );
};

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
  
  .shop-container {
    min-height: 100vh;
    background: linear-gradient(to bottom, #f9fafb, #f3f4f6);
  }
  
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
  
  .shop-header {
    background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
    color: white;
    padding: 3rem 1rem;
    text-align: center;
  }
  
  .shop-header h1 {
    font-size: 3rem;
    font-weight: 800;
    margin-bottom: 0.5rem;
  }
  
  .shop-header p {
    font-size: 1.125rem;
    opacity: 0.9;
  }
  
  .shop-content {
    max-width: 1320px;
    margin: 0 auto;
    padding: 2rem 1rem;
  }
  
  .filter-bar {
    background: white;
    padding: 1.5rem;
    border-radius: 1rem;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    margin-bottom: 2rem;
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    align-items: center;
    justify-content: space-between;
  }
  
  .filter-section {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
    align-items: center;
  }
  
  .search-box {
    display: flex;
    align-items: center;
    background: #f3f4f6;
    border-radius: 0.75rem;
    padding: 0.75rem 1rem;
    min-width: 250px;
  }
  
  .search-box input {
    background: transparent;
    border: none;
    outline: none;
    margin-left: 0.5rem;
    width: 100%;
    font-size: 0.875rem;
  }
  
  .filter-button {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    background: #f3f4f6;
    border: none;
    padding: 0.75rem 1.25rem;
    border-radius: 0.75rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
  }
  
  .filter-button:hover {
    background: #e5e7eb;
  }
  
  .results-count {
    color: #6b7280;
    font-size: 0.875rem;
    font-weight: 600;
  }
  
  .products-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1.75rem;
  }
  
  @media (max-width: 1200px) {
    .products-grid {
      grid-template-columns: repeat(3, 1fr);
    }
  }
  
  @media (max-width: 900px) {
    .products-grid {
      grid-template-columns: repeat(2, 1fr);
      gap: 1.25rem;
    }
  }

  @media (max-width: 600px) {
    .products-grid {
      grid-template-columns: 1fr;
    }
  }
  
  .product-card {
    background: white;
    border-radius: 1.25rem;
    overflow: hidden;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    display: flex;
    flex-direction: column;
    height: 100%;
  }
  
  .product-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 16px 32px rgba(0, 0, 0, 0.15);
  }
  
  .product-image-container {
    position: relative;
    width: 100%;
    height: 340px;
    background: #ffffff;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    border-bottom: 1px solid #f3f4f6;
  }
  
  .product-image {
    width: 100%;
    height: 100%;
    object-fit: contain;
    object-position: center;
    padding: 1rem;
    transition: transform 0.4s ease, padding 0.4s ease;
  }

  .product-card:hover .product-image {
    transform: scale(1.05);
    padding: 0.5rem;
  }
  
  .product-badge {
    position: absolute;
    top: 1rem;
    left: 1rem;
    background: #ef4444;
    color: white;
    padding: 0.375rem 0.875rem;
    border-radius: 9999px;
    font-size: 0.75rem;
    font-weight: 700;
    z-index: 10;
    box-shadow: 0 2px 8px rgba(239, 68, 68, 0.3);
  }
  
  .product-badge.low-stock {
    background: #f59e0b;
    box-shadow: 0 2px 8px rgba(245, 158, 11, 0.3);
  }
  
  .favorite-button {
    position: absolute;
    top: 1rem;
    right: 1rem;
    background: rgba(255, 255, 255, 0.95);
    border: none;
    padding: 0.625rem;
    border-radius: 9999px;
    cursor: pointer;
    transition: all 0.3s;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
    z-index: 10;
    backdrop-filter: blur(4px);
  }
  
  .favorite-button:hover {
    background: #fee2e2;
    transform: scale(1.15);
    box-shadow: 0 4px 16px rgba(239, 68, 68, 0.2);
  }

  .favorite-button.active {
    background: #fee2e2;
  }

  .favorite-button.active svg {
    fill: #ef4444;
    color: #ef4444;
  }
  
  .product-info {
    padding: 1.25rem;
    flex: 1;
    display: flex;
    flex-direction: column;
  }
  
  .product-category {
    font-size: 0.7rem;
    color: #6b7280;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    margin-bottom: 0.5rem;
  }
  
  .product-name {
    font-size: 1.125rem;
    font-weight: 700;
    color: #1f2937;
    margin-bottom: 0.5rem;
    line-height: 1.4;
    min-height: 2.8rem;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  
  .product-description {
    font-size: 0.875rem;
    color: #6b7280;
    margin-bottom: 1rem;
    line-height: 1.5;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    flex: 1;
  }
  
  .product-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 0.75rem;
    padding-top: 0.75rem;
    border-top: 1px solid #f3f4f6;
  }
  
  .product-price {
    font-size: 1.625rem;
    font-weight: 800;
    color: #059669;
    letter-spacing: -0.02em;
  }
  
  .stock-info {
    font-size: 0.75rem;
    color: #6b7280;
    font-weight: 700;
    padding: 0.25rem 0.625rem;
    border-radius: 0.375rem;
    background: #f3f4f6;
  }
  
  .stock-info.in-stock {
    color: #059669;
    background: #d1fae5;
  }
  
  .stock-info.low-stock {
    color: #f59e0b;
    background: #fef3c7;
  }
  
  .stock-info.out-of-stock {
    color: #ef4444;
    background: #fee2e2;
  }

  .rating-section {
    margin-top: 1rem;
    padding-top: 1rem;
    border-top: 1px solid #f3f4f6;
    display: flex;
    flex-direction: column;
    gap: 0.625rem;
  }

  .rating-display {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .rating-stars {
    display: flex;
    gap: 2px;
  }

  .rating-text {
    font-size: 0.875rem;
    color: #6b7280;
    font-weight: 600;
  }

  .no-rating-text {
    font-size: 0.875rem;
    color: #9ca3af;
    font-style: italic;
  }

  .user-rating-label {
    font-size: 0.75rem;
    color: #6b7280;
    font-weight: 600;
    margin-bottom: 0.25rem;
  }
  
  .add-to-cart-button {
    background: linear-gradient(135deg, #4f46e5 0%, #6366f1 100%);
    color: white;
    border: none;
    padding: 0.875rem 1.5rem;
    border-radius: 0.875rem;
    font-weight: 700;
    font-size: 0.9rem;
    cursor: pointer;
    transition: all 0.3s;
    width: 100%;
    margin-top: 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    box-shadow: 0 4px 12px rgba(79, 70, 229, 0.3);
  }
  
  .add-to-cart-button:hover {
    background: linear-gradient(135deg, #4338ca 0%, #4f46e5 100%);
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(79, 70, 229, 0.4);
  }

  .add-to-cart-button:active {
    transform: translateY(0);
  }
  
  .add-to-cart-button:disabled {
    background: #9ca3af;
    cursor: not-allowed;
    box-shadow: none;
    transform: none;
  }
  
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
    border-top-color: #4f46e5;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }
  
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
  
  .empty-state {
    text-align: center;
    padding: 4rem 1rem;
  }
  
  .empty-state-icon {
    font-size: 4rem;
    margin-bottom: 1rem;
  }
  
  .empty-state h3 {
    font-size: 1.5rem;
    font-weight: 700;
    color: #1f2937;
    margin-bottom: 0.5rem;
  }
  
  .empty-state p {
    color: #6b7280;
  }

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
    font-weight: 600;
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
  
  @media (max-width: 768px) {
    .shop-header h1 {
      font-size: 2rem;
    }
    
    .filter-bar {
      flex-direction: column;
      align-items: stretch;
    }
    
    .search-box {
      min-width: 100%;
    }

    .product-image-container {
      height: 280px;
    }
  }
`;



const Shop = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [user, setUser] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [wishlist, setWishlist] = useState(new Set());
  const [ratings, setRatings] = useState({});
  const [userRatings, setUserRatings] = useState({});

  // Load user data and cart count
  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      try {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        loadCartCount(parsedUser.id);
        loadWishlist(parsedUser.id);
        loadUserRatings(parsedUser.id);
      } catch (error) {
        console.error('Error parsing user data:', error);
      }
    }
  }, []);

  // Load wishlist
  const loadWishlist = async (userId) => {
    try {
      const response = await fetch(`${API_URL}/wishlist/${userId}`);
      const data = await response.json();
      if (data.success) {
        const wishlistSet = new Set(data.wishlist.map(item => item.product_id));
        setWishlist(wishlistSet);
        setWishlistCount(data.wishlist.length);
      }
    } catch (error) {
      console.error('Error loading wishlist:', error);
    }
  };

  /* ---------------- RATINGS ---------------- */
  const loadRatings = async () => {
    try {
      const res = await fetch(`${API_URL}/ratings/all`);
      const data = await res.json();
      if (data.success) {
        const map = {};
        data.ratings.forEach(r => {
          map[r.product_id] = {
            avg_rating: parseFloat(r.avg_rating) || 0,
            total_ratings: parseInt(r.total_ratings) || 0
          };
        });
        setRatings(map);
      }
    } catch (error) {
      console.error('Error loading ratings:', error);
    }
  };

  const loadUserRatings = async (id) => {
    try {
      const res = await fetch(`${API_URL}/ratings/user/${id}`);
      const data = await res.json();
      if (data.success) {
        const map = {};
        data.ratings.forEach(r => map[r.product_id] = parseInt(r.rating) || 0);
        setUserRatings(map);
      }
    } catch (error) {
      console.error('Error loading user ratings:', error);
    }
  };

  const rateProduct = async (productId, rating) => {
    if (!user) {
      alert('Please login to rate products');
      navigate("/login");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/ratings/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: user.id,
          product_id: productId,
          rating
        })
      });

      const data = await response.json();

      if (data.success) {
        // Update local state immediately
        setUserRatings(prev => ({...prev, [productId]: rating}));
        loadRatings();
        loadUserRatings(user.id);
        showMsg("Rating saved successfully!");
      } else {
        alert('Failed to save rating: ' + data.error);
      }
    } catch (error) {
      console.error('Error saving rating:', error);
      alert('Error saving rating. Please try again.');
    }
  };

  const showMsg = (msg) => {
    setSuccessMessage(msg);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2500);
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

  // Fetch products
  useEffect(() => {
    fetchProducts();
    loadRatings();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/products`);
      const data = await response.json();
      
      if (data.success) {
        setProducts(data.products);
        setFilteredProducts(data.products);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  // Filter products
  useEffect(() => {
    let filtered = products;

    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedCategory !== 'All') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    setFilteredProducts(filtered);
  }, [searchQuery, selectedCategory, products]);

  const categories = ['All', ...new Set(products.map(p => p.category))];

  const getStockStatus = (stock) => {
    if (stock === 0) return { text: 'Out of Stock', class: 'out-of-stock' };
    if (stock <= 20) return { text: `Only ${stock} left`, class: 'low-stock' };
    return { text: 'In Stock', class: 'in-stock' };
  };

  const showSuccessMessage = (message) => {
    setSuccessMessage(message);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleToggleWishlist = async (product) => {
    if (!user) {
      alert('Please login to add items to wishlist');
      navigate('/login');
      return;
    }

    const isInWishlist = wishlist.has(product.id);

    try {
      if (isInWishlist) {
        const response = await fetch(`${API_URL}/wishlist/remove`, {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            user_id: user.id,
            product_id: product.id
          })
        });

        const data = await response.json();

        if (data.success) {
          const newWishlist = new Set(wishlist);
          newWishlist.delete(product.id);
          setWishlist(newWishlist);
          setWishlistCount(prev => prev - 1);
          showSuccessMessage(`${product.name} removed from wishlist`);
        } else {
          alert('Failed to remove from wishlist: ' + data.error);
        }
      } else {
        const response = await fetch(`${API_URL}/wishlist/add`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            user_id: user.id,
            product_id: product.id
          })
        });

        const data = await response.json();

        if (data.success) {
          const newWishlist = new Set(wishlist);
          newWishlist.add(product.id);
          setWishlist(newWishlist);
          setWishlistCount(prev => prev + 1);
          showSuccessMessage(`${product.name} added to wishlist!`);
        } else {
          alert('Failed to add to wishlist: ' + data.error);
        }
      }
    } catch (error) {
      console.error('Error toggling wishlist:', error);
      alert('Error updating wishlist. Please try again.');
    }
  };

  const handleAddToCart = async (product) => {
    if (!user) {
      alert('Please login to add items to cart');
      navigate('/login');
      return;
    }

    try {
      const response = await fetch(`${API_URL}/cart/add`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user_id: user.id,
          product_id: product.id,
          quantity: 1
        })
      });

      const data = await response.json();

      if (data.success) {
        showSuccessMessage(`${product.name} added to cart!`);
        loadCartCount(user.id);
      } else {
        alert('Failed to add to cart: ' + data.error);
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert('Error adding to cart. Please try again.');
    }
  };

  return (
    <>
      <style>{styles}</style>
      <div className="shop-container">
        {showSuccess && (
          <div className="success-message">
            ✓ {successMessage}
          </div>
        )}

        <nav className="navbar">
          <div className="nav-container">
            <div className="nav-content">
              <div className="logo" onClick={() => navigate('/')}>
                <h1>gocart.</h1>
              </div>
              
              <div className="nav-links">
                <Link to="/home">Home</Link>
                <Link to="/shop" className="active">Shop</Link>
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

                {user ? (
                  <span style={{fontWeight: 600, color: '#374151'}}>
                    Hi, {user.full_name}
                  </span>
                ) : (
                  <Link to="/login">
                    <button className="login-button">Login</button>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </nav>

        <div className="shop-header">
          <h1>Our Products</h1>
          <p>Discover amazing deals on quality products</p>
        </div>

        <div className="shop-content">
          <div className="filter-bar">
            <div className="filter-section">
              <div className="search-box">
                <Search size={20} color="#6b7280" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <select
                className="filter-button"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                style={{appearance: 'none'}}
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="results-count">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} found
            </div>
          </div>

          {loading ? (
            <div className="loading-container">
              <div className="loading-spinner"></div>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">🔍</div>
              <h3>No Products Found</h3>
              <p>Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className="products-grid">
              {filteredProducts.map((product) => {
                const stockStatus = getStockStatus(product.stock);
                const isInWishlist = wishlist.has(product.id);
                const productRating = ratings[product.id];
                
                return (
                  <div key={product.id} className="product-card">
                    <div className="product-image-container">
                      {product.stock <= 20 && product.stock > 0 && (
                        <div className="product-badge low-stock">Low Stock</div>
                      )}
                      {product.stock === 0 && (
                        <div className="product-badge">Sold Out</div>
                      )}
                      
                      <button 
                        className={`favorite-button ${isInWishlist ? 'active' : ''}`}
                        onClick={() => handleToggleWishlist(product)}
                      >
                        <Heart size={20} />
                      </button>

                      {product.image ? (
                        <img
                          src={`http://localhost:5000${product.image}`}
                          alt={product.name}
                          className="product-image" width="50px" height="50px"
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
                      <div className="product-category">{product.category}</div>
                      <h3 className="product-name">{product.name}</h3>
                      {product.description && (
                        <p className="product-description">{product.description}</p>
                      )}

                      <div className="product-footer">
                        <div className="product-price">
                          ${parseFloat(product.price).toFixed(2)}
                        </div>
                        <div className={`stock-info ${stockStatus.class}`}>
                          {stockStatus.text}
                        </div>
                      </div>

                      {/* Rating Display */}
                      <div style={{ 
                        marginTop: '1rem', 
                        paddingTop: '1rem', 
                        borderTop: '1px solid #e5e7eb',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.5rem'
                      }}>
                        {productRating && productRating.avg_rating > 0 ? (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <div style={{ display: 'flex', gap: '2px' }}>
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                  key={star}
                                  size={16}
                                  style={{
                                    fill: star <= productRating.avg_rating ? "#facc15" : "none",
                                    color: "#facc15"
                                  }}
                                />
                              ))}
                            </div>
                            <span style={{ fontSize: '0.875rem', color: '#6b7280', fontWeight: 500 }}>
                              {productRating.avg_rating.toFixed(1)} ({productRating.total_ratings})
                            </span>
                          </div>
                        ) : (
                          <div style={{ fontSize: '0.875rem', color: '#9ca3af' }}>
                            No ratings yet
                          </div>
                        )}

                        {user && (
                          <div>
                            <div style={{ fontSize: '0.75rem', color: '#6b7280', marginBottom: '0.25rem' }}>
                              Your rating:
                            </div>
                            <StarRating
                              value={userRatings[product.id] || 0}
                              onRate={(rating) => rateProduct(product.id, rating)}
                            />
                          </div>
                        )}
                      </div>

                      <button
                        className="add-to-cart-button"
                        onClick={() => handleAddToCart(product)}
                        disabled={product.stock === 0}
                      >
                        <ShoppingCart size={18} />
                        {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Shop;