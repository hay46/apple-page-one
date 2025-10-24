import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="apple-footer">
      <div className="footer-container">
        <div className="footer-section">
          <h4>Shop and Learn</h4>
          <ul>
            <li>Store</li>
            <li>Mac</li>
            <li>iPad</li>
            <li>iPhone</li>
            <li>Watch</li>
            <li>Vision</li>
            <li>AirPods</li>
            <li>TV & Home</li>
            <li>Entertainment</li>
            <li>Accessories</li>
            <li>Support</li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Account</h4>
          <ul>
            <li>Manage Your Apple ID</li>
            <li>Apple Store Account</li>
            <li>iCloud.com</li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Apple Store</h4>
          <ul>
            <li>Find a Store</li>
            <li>Genius Bar</li>
            <li>Today at Apple</li>
            <li>Apple Camp</li>
            <li>Financing</li>
            <li>Order Status</li>
            <li>Shopping Help</li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>For Business</h4>
          <ul>
            <li>Apple and Business</li>
            <li>Shop for Business</li>
          </ul>
          <h4>For Education</h4>
          <ul>
            <li>Apple and Education</li>
            <li>Shop for Education</li>
            <li>College Student Offer</li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Apple Values</h4>
          <ul>
            <li>Accessibility</li>
            <li>Environment</li>
            <li>Inclusion and Diversity</li>
            <li>Privacy</li>
            <li>Supplier Responsibility</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Apple Inc. All rights reserved.</p>
        <div className="legal-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Use</a>
          <a href="#">Sales and Refunds</a>
          <a href="#">Legal</a>
          <a href="#">Site Map</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
