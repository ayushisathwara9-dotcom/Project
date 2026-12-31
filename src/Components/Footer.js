import React from "react";
import "./Footer.css";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";


export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Brand Section */}
        <div className="footer-section">
          <h2 className="brand">Kanisha</h2>
          <p className="brand-text">
            Discover timeless traditional jewellery crafted with elegance,
            culture and royal Gujarati heritage.
          </p>

          <div className="social-icons">
            <FaFacebook />
            <FaInstagram />
            <FaTwitter />
            <FaYoutube />
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li>Home</li>
            <li>Rings</li>
            <li>Necklace</li>
            <li>Earrings</li>
            <li>Bangles</li>
            <li>Hair Broach</li>
            <li>Wishlist</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Customer Support */}
        <div className="footer-section">
          <h3>Customer Support</h3>
          <ul>
            <li>Order Tracking</li>
            <li>Return Policy</li>
            <li>Shipping Info</li>
            <li>FAQ</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>Email: kanisha@jewellery.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Location: India</p>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 Kanisha Jewellery | Designed by Ayushi Sathwara
      </div>

    </footer>
  );
}