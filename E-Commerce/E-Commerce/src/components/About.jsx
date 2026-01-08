import React, { useState } from "react";
import {
  ShoppingCart,
  Search,
  Menu,
  Award,
  Users,
  TrendingUp,
  Heart,
  X
} from "lucide-react";
import { Link } from "react-router-dom";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: 'Inter', sans-serif; }
  .about-container { min-height: 100vh; background: linear-gradient(to bottom right, #f9fafb, #f3f4f6); }

  /* Top Banner */
  .top-banner { background: linear-gradient(to right, #a855f7, #ec4899); color: white; padding: 0.5rem 1rem; }
  .banner-content { max-width: 1280px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; }
  .banner-text { font-size: 0.875rem; font-weight: 500; }
  .banner-actions { display: flex; align-items: center; gap: 0.75rem; }
  .claim-button { background: white; color: #a855f7; padding: 0.25rem 1rem; border-radius: 9999px; font-size: 0.875rem; font-weight: 600; border: none; cursor: pointer; transition: 0.2s; }
  .claim-button:hover { background: #f3f4f6; }
  .close-button { background: transparent; border: none; color: white; padding: 0.25rem; border-radius: 0.25rem; cursor: pointer; transition: 0.2s; }
  .close-button:hover { background: rgba(255, 255, 255, 0.2); }

  /* Navigation */
  .navbar { background: white; box-shadow: 0 1px 3px rgba(0,0,0,0.1); padding: 0.75rem 1rem; }
  .nav-container { max-width: 1280px; margin: 0 auto; }
  .nav-content { display: flex; align-items: center; justify-content: space-between; }
  .logo h1 { font-size: 1.5rem; font-weight: 700; color: #059669; cursor: pointer; }

  .nav-links { display: none; gap: 2rem; }
  @media (min-width: 768px) { .nav-links { display: flex; } }
  .nav-links a { color: #374151; text-decoration: none; transition: 0.2s; font-weight: 500; }
  .nav-links a:hover, .nav-links a.active { color: #059669; }

  .nav-actions { display: flex; align-items: center; gap: 1rem; }

  .search-bar { display: none; align-items: center; background: #f3f4f6; border-radius: 9999px; padding: 0.5rem 1rem; }
  @media (min-width: 1024px) { .search-bar { display: flex; } }
  .search-icon { color: #9ca3af; margin-right: 0.5rem; }
  .search-input { background: transparent; border: none; outline: none; font-size: 0.875rem; width: 12rem; }

  .cart-button { position: relative; background: transparent; border: none; cursor: pointer; transition: 0.2s; }
  .cart-button:hover { color: #059669; }
  .cart-badge { position: absolute; top: -0.5rem; right: -0.5rem; background: #ef4444; color: white; font-size: 0.75rem; width: 1.25rem; height: 1.25rem; border-radius: 9999px; display: flex; align-items: center; justify-content: center; }

  .login-button { background: #4f46e5; color: white; padding: 0.5rem 1.5rem; border-radius: 9999px; font-weight: 600; border: none; cursor: pointer; transition: 0.2s; display: none; }
  @media (min-width: 768px) { .login-button { display: block; } }
  .login-button:hover { background: #4338ca; }

  .menu-toggle { display: block; background: transparent; border: none; cursor: pointer; }
  @media (min-width: 768px) { .menu-toggle { display: none; } }

  /* Page Content */
  .about-content { max-width: 1280px; margin: 0 auto; padding: 3rem 1rem; }

  .about-hero { text-align: center; margin-bottom: 4rem; }
  .about-hero h1 { font-size: 3rem; font-weight: 800; color: #1f2937; margin-bottom: 1rem; }
  .about-hero p { font-size: 1.25rem; color: #6b7280; max-width: 48rem; margin: 0 auto; line-height: 1.8; }

  .mission-section { background: white; border-radius: 1.5rem; padding: 3rem; margin-bottom: 3rem; box-shadow: 0 10px 15px rgba(0,0,0,0.1); }
  .mission-section h2 { font-size: 2rem; font-weight: 700; margin-bottom: 1rem; }
  .mission-section p { font-size: 1.125rem; line-height: 1.8; color: #4b5563; margin-bottom: 1rem; }

  .values-section { margin-bottom: 3rem; }
  .values-section h2 { text-align: center; font-size: 2.5rem; font-weight: 700; margin-bottom: 3rem; }
  .values-grid { display: grid; grid-template-columns: 1fr; gap: 2rem; }
  @media (min-width: 768px) { .values-grid { grid-template-columns: repeat(2,1fr); } }
  @media (min-width: 1024px) { .values-grid { grid-template-columns: repeat(4,1fr); } }

  .value-card { background: white; border-radius: 1rem; padding: 2rem; text-align: center; box-shadow: 0 4px 6px rgba(0,0,0,0.1); transition: 0.3s; }
  .value-card:hover { transform: translateY(-0.5rem); box-shadow: 0 10px 15px rgba(0,0,0,0.15); }
  .value-icon { background: linear-gradient(135deg, #6ee7b7, #34d399); width: 4rem; height: 4rem; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1rem; }

  .about-stats { background: linear-gradient(135deg, #6ee7b7, #34d399); border-radius: 1.5rem; padding: 3rem; margin-bottom: 3rem; }
  .stats-grid { display: grid; grid-template-columns: 1fr; gap: 2rem; }
  @media (min-width: 768px) { .stats-grid { grid-template-columns: repeat(2,1fr); } }
  @media (min-width: 1024px) { .stats-grid { grid-template-columns: repeat(4,1fr); } }
  .stat-item { text-align: center; }
  .stat-item h3 { font-size: 3rem; font-weight: 800; margin-bottom: 0.5rem; }

  .team-section { margin-bottom: 3rem; }
  .team-section h2 { text-align: center; font-size: 2.5rem; font-weight: 700; margin-bottom: 1rem; }
  .team-section p { text-align: center; font-size: 1.125rem; color: #6b7280; max-width: 48rem; margin: 0 auto 3rem; }

  .team-grid { display: grid; grid-template-columns: 1fr; gap: 2rem; }
  @media (min-width: 768px) { .team-grid { grid-template-columns: repeat(2,1fr); } }
  @media (min-width: 1024px) { .team-grid { grid-template-columns: repeat(3,1fr); } }

  .team-member { background: white; padding: 2rem; border-radius: 1rem; text-align: center; box-shadow: 0 4px 6px rgba(0,0,0,0.1); transition: 0.3s; }
  .team-member:hover { transform: translateY(-0.5rem); box-shadow: 0 10px 15px rgba(0,0,0,0.15); }
  .member-avatar { width: 8rem; height: 8rem; border-radius: 50%; margin: 0 auto 1rem; background: linear-gradient(135deg, #c7d2fe, #a5b4fc); display: flex; align-items: center; justify-content: center; font-size: 3rem; color: #4f46e5; }

  .cta-section { background: linear-gradient(135deg, #4f46e5, #7c3aed); padding: 3rem; border-radius: 1.5rem; color: white; text-align: center; }
  .cta-button { background: white; color: #4f46e5; padding: 1rem 2rem; border: none; font-size: 1.125rem; font-weight: 700; border-radius: 9999px; cursor: pointer; transition: 0.3s; }
  .cta-button:hover { transform: translateY(-0.25rem); box-shadow: 0 15px 20px rgba(0,0,0,0.3); }
`;

const About = () => {
  const [showBanner, setShowBanner] = useState(true);

  return (
    <>
      <style>{styles}</style>

      <div className="about-container">
        {/* Top Banner */}
        

        

        {/* Page Content */}
        <div className="about-content">
          <div className="about-hero">
            <h1>About Gocart</h1>
            <p>
              We're on a mission to make quality gadgets accessible to everyone.
              Founded in 2020, Gocart has become a trusted destination for tech
              enthusiasts seeking the latest innovations at prices they can
              trust.
            </p>
          </div>

          <div className="mission-section">
            <h2>Our Mission</h2>
            <p>
              At Gocart, we believe technology should enhance lives, not break
              the bank. We carefully curate every product in our store,
              ensuring quality, functionality, and value.
            </p>
            <p>
              Our team works tirelessly to partner with leading manufacturers
              and emerging brands, always seeking innovative products you'll
              love.
            </p>
          </div>

          <div className="values-section">
            <h2>Our Core Values</h2>
            <div className="values-grid">
              <div className="value-card">
                <div className="value-icon">
                  <Award size={32} color="white" />
                </div>
                <h3>Quality First</h3>
                <p>Every product is tested and verified before it reaches you.</p>
              </div>

              <div className="value-card">
                <div className="value-icon">
                  <Users size={32} color="white" />
                </div>
                <h3>Customer Focus</h3>
                <p>You're at the center of everything we do.</p>
              </div>

              <div className="value-card">
                <div className="value-icon">
                  <TrendingUp size={32} color="white" />
                </div>
                <h3>Innovation</h3>
                <p>We stay ahead of tech trends to bring you the best.</p>
              </div>

              <div className="value-card">
                <div className="value-icon">
                  <Heart size={32} color="white" />
                </div>
                <h3>Trust</h3>
                <p>Clear pricing, honest reviews, and reliable service.</p>
              </div>
            </div>
          </div>

          <div className="about-stats">
            <div className="stats-grid">
              <div className="stat-item">
                <h3>500+</h3>
                <p>Products Available</p>
              </div>
              <div className="stat-item">
                <h3>50k+</h3>
                <p>Happy Customers</p>
              </div>
              <div className="stat-item">
                <h3>4.8★</h3>
                <p>Average Rating</p>
              </div>
              <div className="stat-item">
                <h3>24/7</h3>
                <p>Customer Support</p>
              </div>
            </div>
          </div>

          <div className="team-section">
            <h2>Meet Our Team</h2>
            <p>
              Gocart is driven by a passionate team dedicated to delivering the
              best products and customer experience.
            </p>

            <div className="team-grid">
              <div className="team-member">
                <div className="member-avatar">JD</div>
                <h3>John Doe</h3>
                <p>Founder & CEO</p>
                <span>Tech visionary with 15+ years in electronics.</span>
              </div>

              <div className="team-member">
                <div className="member-avatar">SM</div>
                <h3>Sarah Miller</h3>
                <p>Head of Product</p>
                <span>
                  Ensures every product meets our high standards.
                </span>
              </div>

              <div className="team-member">
                <div className="member-avatar">RC</div>
                <h3>Robert Chen</h3>
                <p>Customer Success Lead</p>
                <span>
                  Dedicated to making your shopping experience exceptional.
                </span>
              </div>
            </div>
          </div>

          <div className="cta-section">
            <h2>Ready to Start Shopping?</h2>
            <p>
              Explore our collection of curated gadget selections.
            </p>
            <button className="cta-button">Browse Products</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;
