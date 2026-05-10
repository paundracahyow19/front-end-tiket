import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <Link to="/" className="logo">
          <span className="logo-text">PAUNDRA</span>
          <span className="logo-subtext">EKSPRES</span>
        </Link>
        <div className="nav-links">
          <Link to="/">Beranda</Link>
          <Link to="/tickets">Pesan Tiket</Link>
          <Link to="/jadwal">Jadwal Kereta</Link>
        </div>
        <div className="nav-actions">
          <button className="btn-login">Masuk</button>
          <button className="btn-register">Daftar</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
