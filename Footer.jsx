import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="logo">
            <span className="logo-text">PAUNDRA</span>
            <span className="logo-subtext">EKSPRES</span>
          </div>
          <p>Solusi perjalanan kereta api modern dan terpercaya di Indonesia.</p>
        </div>
        <div className="footer-links">
          <h4>Layanan</h4>
          <Link to="/tickets">Pesan Tiket</Link>
          <Link to="/jadwal">Jadwal Kereta</Link>
        </div>
        <div className="footer-links">
          <h4>Bantuan</h4>
          <Link to="/help">Pusat Bantuan</Link>
          <Link to="/contact">Hubungi Kami</Link>
          <Link to="/faq">FAQ</Link>
        </div>
        <div className="footer-social">
          <h4>Ikuti Kami</h4>
          <div className="social-icons">
            <span>FB</span>
            <span>IG</span>
            <span>TW</span>
          </div>
        </div>
      </div>
      <div className="footer-bottom container">
        <p>&copy; 2024 Paundra Ekspres. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
