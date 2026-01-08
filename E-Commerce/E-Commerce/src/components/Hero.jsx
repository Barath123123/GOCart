import React, { useState } from 'react';
import { ShoppingCart, Search, X, Menu, ChevronRight } from 'lucide-react';
import heroImage from '../assets/images/img2.png';
import earbudImage from '../assets/images/ear.png';
import watchImage from '../assets/images/watch.png';
import { Link } from "react-router-dom";
import About from "./About";
import Contact from "./Contact";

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
  
  /* Navigation */
  .navbar {
    background: white;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    padding: 0.75rem 1rem;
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
  }
  
  .nav-links a:hover {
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
  
  .cart-button {
    position: relative;
    background: transparent;
    border: none;
    cursor: pointer;
    transition: color 0.2s;
  }
  
  .cart-button:hover {
    color: #059669;
  }
  
  .cart-badge {
    position: absolute;
    top: -0.5rem;
    right: -0.5rem;
    background: #ef4444;
    color: white;
    font-size: 0.75rem;
    width: 1.25rem;
    height: 1.25rem;
    border-radius: 9999px;
    display: flex;
    align-items: center;
    justify-content: center;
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
  
  .desktop-login {
    display: none;
  }
  
  @media (min-width: 768px) {
    .desktop-login {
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
  }
  
  .mobile-menu a:hover {
    color: #059669;
  }
  
  .mobile-login {
    width: 100%;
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
  }
  
  /* Character Illustration */
  .hero-image {
    position: absolute;
    right: 0;
    bottom: 0;
    width: 16rem;
    height: 20rem;
    pointer-events: none;
  }
  
  .character-container {
    position: absolute;
    bottom: 0;
    right: 2rem;
    width: 14rem;
    height: 18rem;
  }
  
  .character-head {
    position: absolute;
    top: 2rem;
    left: 50%;
    transform: translateX(-50%);
    width: 6rem;
    height: 7rem;
    background: #fcd34d;
    border-radius: 50%;
  }
  
  .character-head::before {
    content: '';
    position: absolute;
    top: 2.5rem;
    left: 1.75rem;
    width: 0.5rem;
    height: 0.25rem;
    background: #1f2937;
    border-radius: 50%;
  }
  
  .character-head::after {
    content: '';
    position: absolute;
    top: 2.5rem;
    right: 1.75rem;
    width: 0.5rem;
    height: 0.25rem;
    background: #1f2937;
    border-radius: 50%;
  }
  
  .character-head .smile {
    position: absolute;
    top: 3.5rem;
    left: 50%;
    transform: translateX(-50%);
    width: 2rem;
    height: 1rem;
    border-bottom: 2px solid #1f2937;
    border-radius: 50%;
  }
  
  .hair-bun {
    position: absolute;
    top: -0.5rem;
    left: 50%;
    transform: translateX(-50%);
    width: 4rem;
    height: 4rem;
    background: #78350f;
    border-radius: 50%;
  }
  
  .headphone {
    position: absolute;
    width: 3rem;
    height: 4rem;
  }
  
  .left-headphone {
    top: 1.5rem;
    left: -2rem;
  }
  
  .left-headphone::before {
    content: '';
    position: absolute;
    width: 3rem;
    height: 4rem;
    background: #14b8a6;
    border-radius: 1rem;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    border: 4px solid #0d9488;
  }
  
  .left-headphone::after {
    content: '';
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    left: 2.5rem;
    width: 1.5rem;
    height: 0.25rem;
    background: #0d9488;
  }
  
  .right-headphone {
    top: 1.5rem;
    right: -2rem;
  }
  
  .right-headphone::before {
    content: '';
    position: absolute;
    width: 3rem;
    height: 4rem;
    background: #14b8a6;
    border-radius: 1rem;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    border: 4px solid #0d9488;
  }
  
  .right-headphone::after {
    content: '';
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    right: 2.5rem;
    width: 1.5rem;
    height: 0.25rem;
    background: #0d9488;
  }
  
  .headphone-band {
    position: absolute;
    top: -1rem;
    left: 50%;
    transform: translateX(-50%);
    width: 5rem;
    height: 3rem;
    border-top: 8px solid #0d9488;
    border-radius: 50% 50% 0 0;
  }
  
  .character-body {
    position: absolute;
    top: 10rem;
    left: 50%;
    transform: translateX(-50%);
    width: 10rem;
    height: 8rem;
    background: #10b981;
    border-radius: 3rem 3rem 0 0;
  }
  
  .character-body::before {
    content: '';
    position: absolute;
    bottom: 2rem;
    left: 50%;
    transform: translateX(-50%);
    width: 5rem;
    height: 0.75rem;
    background: #6ee7b7;
    border-radius: 9999px;
  }
  
  .arm-left {
    position: absolute;
    top: 1rem;
    left: -3rem;
    width: 3rem;
    height: 6rem;
    background: #10b981;
    border-radius: 9999px;
    transform: rotate(-45deg);
  }
  
  .arm-right {
    position: absolute;
    top: 1rem;
    right: -3rem;
    width: 3rem;
    height: 6rem;
    background: #10b981;
    border-radius: 9999px;
    transform: rotate(45deg);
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
  
  .earbuds {
    position: relative;
    width: 5rem;
    height: 4rem;
  }
  
  .earbud-case {
    position: relative;
    width: 5rem;
    height: 4rem;
    background: white;
    border-radius: 1rem;
    box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
  }
  
  .earbud-case::before {
    content: '';
    position: absolute;
    top: 0.5rem;
    left: 50%;
    transform: translateX(-50%);
    width: 4rem;
    height: 0.5rem;
    background: #e5e7eb;
    border-radius: 9999px;
  }
  
  .earbud {
    position: absolute;
    width: 2rem;
    height: 2.5rem;
    background: white;
    border-radius: 9999px;
    box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
  }
  
  .earbud::after {
    content: '';
    position: absolute;
    bottom: 0.25rem;
    left: 50%;
    transform: translateX(-50%);
    width: 1rem;
    height: 1.5rem;
    background: #1f2937;
    border-radius: 9999px;
  }
  
  .left-earbud {
    top: -0.5rem;
    left: 0.5rem;
  }
  
  .right-earbud {
    top: -0.5rem;
    right: 0.5rem;
  }
  
  .smartwatch {
    position: relative;
    width: 4rem;
    height: 5rem;
  }
  
  .smartwatch::before {
    content: '';
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 2rem;
    height: 1rem;
    background: #1f2937;
    border-radius: 0.5rem 0.5rem 0 0;
  }
  
  .smartwatch::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 2rem;
    height: 1rem;
    background: #1f2937;
    border-radius: 0 0 0.5rem 0.5rem;
  }
  
  .watch-screen {
    position: absolute;
    top: 1rem;
    left: 0;
    width: 4rem;
    height: 3rem;
    background: #1f2937;
    border-radius: 0.75rem;
    box-shadow: 0 10px 15px rgba(0, 0, 0, 0.2);
  }
  
  .watch-screen::before {
    content: '';
    position: absolute;
    top: 0.25rem;
    left: 0.25rem;
    right: 0.25rem;
    bottom: 0.25rem;
    background: #111827;
    border-radius: 0.5rem;
  }
  
  .watch-screen::after {
    content: '10:30';
    position: absolute;
    top: 0.5rem;
    left: 50%;
    transform: translateX(-50%);
    color: white;
    font-size: 0.625rem;
    font-weight: 700;
    z-index: 1;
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

const Hero = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showBanner, setShowBanner] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [cartCount] = useState(0);

  return (
    <>
      <style>{styles}</style>
      <div className="app-container">
        {/* Top Banner */}
        {showBanner && (
          <div className="top-banner">
            <div className="banner-content">
              <p className="banner-text">Get 20% OFF on Your First Order!</p>
              <div className="banner-actions">
                <button className="claim-button">Claim Offer</button>
                <button onClick={() => setShowBanner(false)} className="close-button" aria-label="Close banner">
                  <X size={18} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="navbar">
          <div className="nav-container">
            <div className="nav-content">
              <div className="logo">
                <h1>Gocart.</h1>
              </div>
              
              {/* Desktop Nav */}
              <div className="nav-links">
                <a href="#home">Home</a>
                <a href="/shop">Shop</a>
                <Link to="/about">About</Link>
                <a href="/contact">Contact</a>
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

                {/* Cart */}
                <button className="cart-button">
                  <ShoppingCart size={24} />
                  {cartCount > 0 && (
                    <span className="cart-badge">{cartCount}</span>
                  )}
                </button>

                {/* Login - Desktop */}
                <Link to="/login"><button className="login-button desktop-login">Login</button></Link>

                {/* Mobile Menu */}
                <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="menu-toggle">
                  <Menu size={24} />
                </button>
              </div>
              
            </div>

            {/* Mobile Menu Dropdown */}
            {isMenuOpen && (
              <div className="mobile-menu">
                <a href="#home">Home</a>
                <a href="#shop">Shop</a>
                <a href="#about">About</a>
                <a href="#contact">Contact</a>
                <div className="search-bar mobile-search">
                  <Search size={18} className="search-icon" />
                  <input
                    type="text"
                    placeholder="Search products"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="search-input"
                  />
                </div>
                <button className="login-button mobile-login">Login</button>
              </div>
            )}
          </div>
        </nav>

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

                <button className="cta-button">LEARN MORE</button>
              </div>

              {/* Hero Image */}
              <div className="hero-image">
                <img 
                  src={heroImage} 
                  alt="Woman with headphones"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    objectPosition: 'bottom'
                  }}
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
                  <a href="#products" className="card-link">
                    View more <ChevronRight size={16} className="link-icon" />
                  </a>
                </div>

                {/* Earbuds Illustration */}
                <div className="product-image-container">
                  <div className="earbuds">
                     <img 
                  src={earbudImage} 
                  alt="Woman with headphones"
                  style={{ marginLeft: '-40px',
                    marginTop: '-20px',
                    width: '200%',
                    height: '200%',
                    objectFit: 'contain',
                    objectPosition: 'bottom'
                  }}
                />
                  </div>
                </div>
              </div>

              {/* Discounts Card */}
              <div className="product-card discount-card">
                <div className="card-content">
                  <h3 className="card-title large">20%</h3>
                  <h3 className="card-title">discounts</h3>
                  <a href="#discounts" className="card-link">
                    View more <ChevronRight size={16} className="link-icon" />
                  </a>
                </div>

                {/* Smart Watch Illustration */}
                <div className="product-image-container">
                  <div className="earbuds">
                     <img 
                  src={watchImage} 
                  alt="Woman with headphones"
                  style={{
                    marginLeft: '-80px',
                    marginTop: '-20px',
                    width: '200%',
                    height: '200%',
                    objectFit: 'contain',
                    objectPosition: 'bottom'
                  }}
                />
                  </div>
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
      
    </>
  );
};

export default Hero;