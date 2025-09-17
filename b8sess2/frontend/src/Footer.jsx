import React from 'react'
import './Footer.css'
export default function Footer() {
  return (
    <div>
      <footer className="footer">
  <div className="footer-container">
    {/* Brand Section */}
    <div className="footer-brand">
      <h3>⚡ CollabFlow</h3>
      <p>Smarter collaboration and AI-driven productivity for modern teams.</p>
    </div>

    {/* Quick Links */}
    <div className="footer-links">
      <h4>Product</h4>
      <ul>
        <li><a href="#features">Features</a></li>
        <li><a href="#how">How It Works</a></li>
        <li><a href="#integrations">Integrations</a></li>
        <li><a href="#pricing">Pricing</a></li>
      </ul>
    </div>

    {/* Resources */}
    <div className="footer-links">
      <h4>Resources</h4>
      <ul>
        <li><a href="#">Blog</a></li>
        <li><a href="#">Help Center</a></li>
        <li><a href="#">Tutorials</a></li>
        <li><a href="#">Community</a></li>
      </ul>
    </div>

    {/* Company */}
    <div className="footer-links">
      <h4>Company</h4>
      <ul>
        <li><a href="#">About Us</a></li>
        <li><a href="#">Careers</a></li>
        <li><a href="#">Contact</a></li>
        <li><a href="#">Privacy & Terms</a></li>
      </ul>
    </div>

    {/* Social Media */}
    <div className="footer-social">
      <h4>Follow Us</h4>
      <div className="social-icons">
        <a href="#"><i className="fab fa-twitter"></i></a>
        <a href="#"><i className="fab fa-linkedin"></i></a>
        <a href="#"><i className="fab fa-facebook"></i></a>
        <a href="#"><i className="fab fa-instagram"></i></a>
      </div>
    </div>
  </div>

  {/* Bottom Bar */}
  <div className="footer-bottom">
    <p>© {new Date().getFullYear()} CollabFlow. All rights reserved.</p>
  </div>
</footer>

    </div>
  )
}
