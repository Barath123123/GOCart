import React, { useState, useEffect } from 'react';
import { ShoppingCart, Search, X, Menu, ChevronRight, LogOut, User, Heart } from 'lucide-react';
import { Link, useNavigate } from "react-router-dom";
import heroImage from '../assets/images/img2.png';
import earbudImage from '../assets/images/ear.png';
import watchImage from '../assets/images/watch.png';
import About from "./About";
import Contact from "./Contact";
import EnhancedEcommerce from './EnhancedEcommerce';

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
  }
  
  .app-container {
    min-height: 100vh;
    background: linear-gradient(to bottom right, #f9fafb, #f3f4f6);
    display: flex;
    flex-direction: column;
  }
  
  /* Top Banner */
  .top-banner {
    background: linear-gradient(to right, #a855f7, #ec4899);
    color: white;
    padding: 0.5rem 1rem;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 101;
  }
  
  .banner-content {
    max-width: 1280px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  
  .banner-text {
    font-size: 0.875rem;
    font-weight: 500;
  }
  
  .banner-actions {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }
  
  .claim-button {
    background: white;
    color: #a855f7;
    padding: 0.25rem 1rem;
    border-radius: 9999px;
    font-size: 0.875rem;
    font-weight: 600;
    border: none;
    cursor: pointer;
    transition: all 0.2s;
  }
  
  .claim-button:hover {
    background: #f3f4f6;
  }
  
  .close-button {
    background: transparent;
    border: none;
    color: white;
    padding: 0.25rem;
    border-radius: 0.25rem;
    cursor: pointer;
    transition: all 0.2s;
  }
  
  .close-button:hover {
    background: rgba(255, 255, 255, 0.2);
  }
  
  /* Navigation - Fixed */
  .navbar {
    background: white;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    padding: 0.75rem 1rem;
    position: fixed;
    top: 2.5rem;
    left: 0;
    right: 0;
    z-index: 100;
  }
  
  .navbar.no-banner {
    top: 0;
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
    transition: color 0.2s;
    font-weight: 500;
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
  
  .search-bar {
    display: none;
    align-items: center;
    background: #f3f4f6;
    border-radius: 9999px;
    padding: 0.5rem 1rem;
  }
  
  @media (min-width: 1024px) {
    .search-bar.desktop-search {
      display: flex;
    }
  }
  
  .search-icon {
    color: #9ca3af;
    margin-right: 0.5rem;
  }
  
  .search-input {
    background: transparent;
    border: none;
    outline: none;
    font-size: 0.875rem;
    width: 12rem;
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
    text-decoration: none;
    display: inline-block;
  }
  
  .login-button:hover {
    background: #4338ca;
  }
  
  /* User Menu */
  .user-menu-container {
    position: relative;
  }
  
  .user-button {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    background: #f3f4f6;
    padding: 0.5rem 1rem;
    border-radius: 9999px;
    border: none;
    cursor: pointer;
    transition: all 0.2s;
  }
  
  .user-button:hover {
    background: #e5e7eb;
  }
  
  .user-avatar {
    width: 2rem;
    height: 2rem;
    border-radius: 9999px;
    background: #4f46e5;
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 600;
    font-size: 0.875rem;
  }
  
  .user-name {
    font-weight: 600;
    color: #374151;
    max-width: 150px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  
  .user-dropdown {
    position: absolute;
    top: 3rem;
    right: 0;
    background: white;
    border-radius: 0.75rem;
    box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
    padding: 0.5rem;
    min-width: 12rem;
    z-index: 50;
  }
  
  .dropdown-item {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem;
    border-radius: 0.5rem;
    cursor: pointer;
    transition: all 0.2s;
    border: none;
    background: transparent;
    width: 100%;
    text-align: left;
    color: #374151;
    font-size: 0.875rem;
    font-weight: 500;
  }
  
  .dropdown-item:hover {
    background: #f3f4f6;
  }
  
  .dropdown-item.logout {
    color: #ef4444;
  }
  
  .dropdown-item.logout:hover {
    background: #fee2e2;
  }
  
  .desktop-auth {
    display: none;
  }
  
  @media (min-width: 768px) {
    .desktop-auth {
      display: block;
    }
  }
  
  .menu-toggle {
    display: block;
    background: transparent;
    border: none;
    cursor: pointer;
  }
  
  @media (min-width: 768px) {
    .menu-toggle {
      display: none;
    }
  }
  
  .mobile-menu {
    margin-top: 1rem;
    padding-top: 1rem;
    border-top: 1px solid #e5e7eb;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }
  
  .mobile-menu a {
    color: #374151;
    text-decoration: none;
    padding: 0.5rem;
  }
  
  .mobile-menu a:hover {
    color: #059669;
  }
  
  .mobile-auth {
    width: 100%;
  }
  
  .mobile-user-info {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem;
    background: #f3f4f6;
    border-radius: 0.75rem;
  }
  
  .logout-button {
    background: #ef4444;
    color: white;
    padding: 0.5rem 1.5rem;
    border-radius: 9999px;
    font-weight: 600;
    border: none;
    cursor: pointer;
    transition: all 0.2s;
    width: 100%;
  }
  
  .logout-button:hover {
    background: #dc2626;
  }
  
  /* Content Spacing for Fixed Nav */
  .content-wrapper {
    margin-top: 6.5rem;
  }
  
  .content-wrapper.no-banner {
    margin-top: 4rem;
  }
  
  /* Hero Section */
  .hero-section {
    flex: 1;
    max-width: 1280px;
    width: 100%;
    margin: 0 auto;
    padding: 1.5rem 1rem;
  }
  
  .hero-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1rem;
    height: 100%;
  }
  
  @media (min-width: 1024px) {
    .hero-grid {
      grid-template-columns: 2fr 1fr;
    }
  }
  
  .main-hero-card {
    background: linear-gradient(to bottom right, #6ee7b7, #34d399);
    border-radius: 1.5rem;
    padding: 2rem;
    position: relative;
    overflow: hidden;
    box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
    min-height: 400px;
  }
  
  .hero-content {
    position: relative;
    z-index: 10;
    max-width: 28rem;
  }
  
  .hero-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    background: #065f46;
    color: white;
    padding: 0.375rem 1rem;
    border-radius: 9999px;
    font-size: 0.875rem;
    margin-bottom: 1rem;
  }
  
  .badge-news {
    font-weight: 700;
  }
  
  .hero-title {
    font-size: 3rem;
    font-weight: 700;
    color: #1f2937;
    margin-bottom: 0.5rem;
    line-height: 1.1;
  }
  
  .hero-subtitle {
    font-size: 2.25rem;
    font-weight: 700;
    color: #374151;
    margin-bottom: 1.5rem;
    line-height: 1.1;
  }
  
  .price-section {
    margin-bottom: 1.5rem;
  }
  
  .price-label {
    font-size: 0.875rem;
    color: #374151;
  }
  
  .price-value {
    font-size: 2.25rem;
    font-weight: 700;
    color: #1f2937;
  }
  
  .cta-button {
    background: #1f2937;
    color: white;
    padding: 0.75rem 2rem;
    border-radius: 9999px;
    font-weight: 700;
    border: none;
    cursor: pointer;
    box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
    transition: all 0.2s;
  }
  
  .cta-button:hover {
    background: #111827;
    transform: translateY(-2px);
  }
  
  /* Hero Image */
  .hero-image {
    position: absolute;
    right: 0;
    bottom: 0;
    width: 16rem;
    height: 20rem;
    pointer-events: none;
  }
  
  .hero-image img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    object-position: bottom;
  }
  
  /* Side Cards */
  .side-cards {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  
  .product-card {
    border-radius: 1.5rem;
    padding: 1.5rem;
    position: relative;
    overflow: hidden;
    box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
    height: 12rem;
  }
  
  .best-products-card {
    background: linear-gradient(to bottom right, #fcd34d, #fbbf24);
  }
  
  .discount-card {
    background: linear-gradient(to bottom right, #c7d2fe, #a5b4fc);
  }
  
  .card-content {
    position: relative;
    z-index: 10;
  }
  
  .card-title {
    font-size: 1.875rem;
    font-weight: 700;
    color: #1f2937;
    line-height: 1.2;
  }
  
  .card-title.large {
    font-size: 3rem;
  }
  
  .card-link {
    display: inline-flex;
    align-items: center;
    color: #374151;
    text-decoration: none;
    font-weight: 500;
    margin-top: 0.75rem;
    transition: color 0.2s;
  }
  
  .card-link:hover {
    color: #1f2937;
  }
  
  .link-icon {
    margin-left: 0.25rem;
  }
  
  /* Product Images */
  .product-image-container {
    position: absolute;
    right: 1rem;
    top: 50%;
    transform: translateY(-50%);
  }
  
  .product-image-container img {
    margin-left: -40px;
    margin-top: -20px;
    width: 200%;
    height: 200%;
    object-fit: contain;
    object-position: bottom;
  }
  
  /* Stats Section */
  .stats-section {
    background: white;
    padding: 1.5rem 1rem;
    box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.06);
  }
  
  .stats-grid {
    max-width: 1280px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }
  
  @media (min-width: 768px) {
    .stats-grid {
      grid-template-columns: repeat(4, 1fr);
    }
  }
  
  .stat-card {
    text-align: center;
  }
  
  .stat-value {
    font-size: 1.875rem;
    font-weight: 700;
    color: #1f2937;
  }
  
  .stat-label {
    font-size: 0.875rem;
    color: #6b7280;
  }
  
  @media (max-width: 1023px) {
    .hero-image {
      display: none;
    }
    
    .hero-title {
      font-size: 2rem;
    }
    
    .hero-subtitle {
      font-size: 1.5rem;
    }
  }
`;

const Home = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showBanner, setShowBanner] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [user, setUser] = useState(null);
  const [showUserMenu, setShowUserMenu] = useState(false);

  // Check if user is logged in and load cart count
  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      try {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        loadCartCount(parsedUser.id);
        loadWishlistCount(parsedUser.id);
      } catch (error) {
        console.error('Error parsing user data:', error);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }
  }, []);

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

  // Load wishlist count
  const loadWishlistCount = async (userId) => {
    try {
      const response = await fetch(`${API_URL}/wishlist/${userId}`);
      const data = await response.json();
      if (data.success) {
        setWishlistCount(data.wishlist.length);
      }
    } catch (error) {
      console.error('Error loading wishlist:', error);
    }
  };

  // Close user menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showUserMenu && !event.target.closest('.user-menu-container')) {
        setShowUserMenu(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [showUserMenu]);

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setShowUserMenu(false);
    setCartCount(0);
    setWishlistCount(0);
    navigate('/login');
  };

  const handleProfileClick = () => {
    setShowUserMenu(false);
    navigate('/profile');
  };

  return (
    <>
      <style>{styles}</style>
      <div className="app-container">
        {/* Top Banner */}
        {showBanner && (
          <div className="top-banner">
            <div className="banner-content">
              <p className="banner-text">
                {user ? `Welcome back, ${user.full_name}! 🎉` : 'Get 20% OFF on Your First Order!'}
              </p>
              <div className="banner-actions">
                <button className="claim-button">Claim Offer</button>
                <button onClick={() => setShowBanner(false)} className="close-button" aria-label="Close banner">
                  <X size={18} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Navigation - Fixed */}
        <nav className={`navbar ${!showBanner ? 'no-banner' : ''}`}>
          <div className="nav-container">
            <div className="nav-content">
              <div className="logo" onClick={() => navigate('/')}>
                <h1>gocart.</h1>
              </div>
              
              {/* Desktop Nav */}
              <div className="nav-links">
                <Link to="/" className="active">Home</Link>
                <Link to="/shop">Shop</Link>
                <Link to="/about">About</Link>
                <a href="#contact">Contact</a>
              </div>

              <div className="nav-actions">
                {/* Search - Desktop */}
                <div className="search-bar desktop-search">
                  <Search size={18} className="search-icon" />
                  <input
                    type="text"
                    placeholder="Search products"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="search-input"
                  />
                </div>

                {/* Wishlist */}
                <button className="icon-button wishlist-btn" onClick={() => navigate('/wishlist')}>
                  <Heart size={24} />
                  {wishlistCount > 0 && (
                    <span className="icon-badge wishlist-badge">{wishlistCount}</span>
                  )}
                </button>

                {/* Cart */}
                <button className="icon-button" onClick={() => navigate('/cart')}>
                  <ShoppingCart size={24} />
                  {cartCount > 0 && (
                    <span className="icon-badge">{cartCount}</span>
                  )}
                </button>

                {/* Auth - Desktop */}
                <div className="desktop-auth">
                  {user ? (
                    <div className="user-menu-container">
                      <button 
                        className="user-button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowUserMenu(!showUserMenu);
                        }}
                      >
                        <div className="user-avatar">
                          {user.full_name?.charAt(0).toUpperCase()}
                        </div>
                        <span className="user-name">{user.full_name}</span>
                      </button>
                      
                      {showUserMenu && (
                        <div className="user-dropdown">
                          <button className="dropdown-item" onClick={handleProfileClick}>
                            <User size={18} />
                            Profile
                          </button>
                          <button className="dropdown-item logout" onClick={handleLogout}>
                            <LogOut size={18} />
                            Logout
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link to="/login">
                      <button className="login-button">Login</button>
                    </Link>
                  )}
                </div>

                {/* Mobile Menu Toggle */}
                <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="menu-toggle">
                  <Menu size={24} />
                </button>
              </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isMenuOpen && (
              <div className="mobile-menu">
                <Link to="/">Home</Link>
                <Link to="/shop">Shop</Link>
                <Link to="/about">About</Link>
                <a href="#contact">Contact</a>
                
                <div className="search-bar">
                  <Search size={18} className="search-icon" />
                  <input
                    type="text"
                    placeholder="Search products"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="search-input"
                  />
                </div>
                
                {user ? (
                  <>
                    <div className="mobile-user-info">
                      <div className="user-avatar">
                        {user.full_name?.charAt(0).toUpperCase()}
                      </div>
                      <span className="user-name">{user.full_name}</span>
                    </div>
                    <button className="logout-button" onClick={handleLogout}>
                      Logout
                    </button>
                  </>
                ) : (
                  <Link to="/login" className="mobile-auth">
                    <button className="login-button" style={{width: '100%'}}>Login</button>
                  </Link>
                )}
              </div>
            )}
          </div>
        </nav>

        {/* Content with proper spacing for fixed nav */}
        <div className={`content-wrapper ${!showBanner ? 'no-banner' : ''}`}>
          {/* Hero Section */}
          <div className="hero-section">
            <div className="hero-grid">
              {/* Main Hero Card */}
              <div className="main-hero-card">
                <div className="hero-content">
                  {/* Badge */}
                  <div className="hero-badge">
                    <span className="badge-news">NEWS</span>
                    <span className="badge-text">Free Shipping on Orders Above $50!</span>
                  </div>

                  {/* Text Content */}
                  <h2 className="hero-title">Gadgets you'll love.</h2>
                  <h3 className="hero-subtitle">Prices you'll trust.</h3>
                  
                  <div className="price-section">
                    <p className="price-label">Starts from</p>
                    <p className="price-value">$4.90</p>
                  </div>

                  <button className="cta-button" onClick={() => navigate('/shop')}>
                    LEARN MORE
                  </button>
                </div>

                {/* Hero Image */}
                <div className="hero-image">
                  <img 
                    src={heroImage} 
                    alt="Woman with headphones"
                  />
                </div>
              </div>

              {/* Side Cards */}
              <div className="side-cards">
                {/* Best Products Card */}
                <div className="product-card best-products-card">
                  <div className="card-content">
                    <h3 className="card-title">Best</h3>
                    <h3 className="card-title">products</h3>
                    <Link to="/shop" className="card-link">
                      View more <ChevronRight size={16} className="link-icon" />
                    </Link>
                  </div>

                  {/* Earbuds Illustration */}
                  <div className="product-image-container">
                    <img 
                      src={earbudImage} 
                      alt="Wireless Earbuds"
                      style={{ marginLeft: '-20px',
                      marginTop: '-20px',
                      width: '60%',
                      height: '60%',
                      objectFit: 'contain',
                      objectPosition: 'bottom'
                    }}
                    />
                  </div>
                </div>

                {/* Discounts Card */}
                <div className="product-card discount-card">
                  <div className="card-content">
                    <h3 className="card-title large">20%</h3>
                    <h3 className="card-title">discounts</h3>
                    <Link to="/shop" className="card-link">
                      View more <ChevronRight size={16} className="link-icon" />
                    </Link>
                  </div>

                  {/* Smart Watch Illustration */}
                  <div className="product-image-container">
                    <img 
                      src={watchImage} 
                      alt="Smart Watch"
                      style={{ marginLeft: '200px',
                      marginTop: '-20px',
                      width: '40%',
                      height: '40%',
                      objectFit: 'contain',
                      objectPosition: 'bottom'
                    }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
                 
          <About />
          <Contact />

          {/* Stats Section */}
          <div className="stats-section">
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-value">500+</div>
                <div className="stat-label">Products</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">50k+</div>
                <div className="stat-label">Customers</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">4.8★</div>
                <div className="stat-label">Rating</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">24/7</div>
                <div className="stat-label">Support</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;