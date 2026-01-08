import React, { useState } from "react";
import {
  ShoppingCart,
  Search,
  Menu,
  X,
  Mail,
  Phone,
  MapPin,
  Send,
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
  @media (min-width: 768px) { .menu-toggle { display: none; } }/* ============================= */
  /* 🔥 CONTACT SECTION */
  /* ============================= */
  .contact-container {
    min-height: 100vh;
    padding: 4rem 1.5rem;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .contact-heading { text-align: center; max-width: 650px; }
  .contact-heading h1 {
    font-size: 3rem;
    font-weight: 800;
    color: #1f2937;
  }
  .contact-heading p {
    font-size: 1.1rem;
    color: #6b7280;
    margin-top: 0.75rem;
  }

  /* Contact Box */
  .contact-box {
    margin-top: 3rem;
    width: 100%;
    max-width: 1100px;
    background: white;
    border-radius: 24px;
    padding: 3rem;
    box-shadow: 0 10px 30px rgba(0,0,0,0.06);
    display: grid;
    gap: 3rem;
  }
  @media (min-width: 900px) {
    .contact-box { grid-template-columns: 1fr 1fr; }
  }

  /* Info Items */
  .info-item {
    display: flex;
    gap: 1rem;
    align-items: center;
  }
  .info-icon-box {
    padding: 1rem;
    border-radius: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .info-text h3 { font-size: 1.1rem; font-weight: 600; color: #374151; }
  .info-text p { color: #6b7280; font-size: 0.95rem; }

  /* Form */
  .contact-form label {
    font-weight: 600;
    color: #374151;
  }
  .contact-form input,
  .contact-form textarea {
    width: 100%;
    margin-top: 0.5rem;
    padding: 0.9rem;
    border-radius: 12px;
    border: 1px solid #d1d5db;
    font-size: 1rem;
    outline: none;
    transition: 0.3s;
  }
  .contact-form input:focus,
  .contact-form textarea:focus {
    border-color: #3b82f6;
    box-shadow: 0 0 0 2px rgba(59,130,246,0.3);
  }

  .send-btn {
    background: #2563eb;
    color: white;
    padding: 0.9rem 2rem;
    border-radius: 12px;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 0.6rem;
    border: none;
    cursor: pointer;
    transition: 0.25s;
    width: fit-content;
  }
  .send-btn:hover {
    background: #1e40af;
    transform: translateY(-2px);
  }
`;

const Contact = () => {
  const [showBanner, setShowBanner] = useState(true);

  return (
    <>
      <style>{styles}</style>

      <div className="about-container">

        

        {/* Contact Section */}
        <div className="contact-container">

          <div className="contact-heading">
            <h1>Contact Us</h1>
            <p>Have questions? We’d love to hear from you. Fill out the form below and our team will get back to you shortly.</p>
          </div>

          <div className="contact-box">

            {/* LEFT SIDE INFO */}
            <div className="space-y-10">

              <div className="info-item">
                <div className="info-icon-box" style={{ background: "#dbeafe" }}>
                  <Mail className="text-blue-500" />
                </div>
                <div className="info-text">
                  <h3>Email</h3>
                  <p>support@example.com</p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon-box" style={{ background: "#dcfce7" }}>
                  <Phone className="text-green-600" />
                </div>
                <div className="info-text">
                  <h3>Phone</h3>
                  <p>+1 (555) 123-4567</p>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon-box" style={{ background: "#fee2e2" }}>
                  <MapPin className="text-red-500" />
                </div>
                <div className="info-text">
                  <h3>Location</h3>
                  <p>New York, USA</p>
                </div>
              </div>

            </div>

            {/* RIGHT SIDE FORM */}
            <form className="contact-form space-y-6">
              <div>
                <label>Your Name</label>
                <input type="text" placeholder="Enter your name" />
              </div>

              <div>
                <label>Your Email</label>
                <input type="email" placeholder="Enter your email" />
              </div>

              <div>
                <label>Message</label>
                <textarea rows="5" placeholder="Write your message here..."></textarea>
              </div>

              <button type="submit" className="send-btn">
                <Send size={18} />
                Send Message
              </button>
            </form>

          </div>

        </div>

      </div>
    </>
  );
};

export default Contact;