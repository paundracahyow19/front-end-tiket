import React from 'react';
import './Hero.css';
import kaiImage from '../assets/kai1.png';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-image-container">
        <img src={kaiImage} alt="Paundra Ekspres Train" className="hero-image" />
        <div className="hero-overlay"></div>
      </div>
      <div className="container hero-content animate-fade-in">
        <h1>Perjalanan Nyaman, <br /><span className="text-gradient">Kenangan Tak Terlupakan.</span></h1>
        <p>Nikmati pengalaman perjalanan kereta api terbaik di Indonesia bersama Paundra Ekspres.</p>
        <div className="hero-cta">
          <button className="btn-primary">Jelajahi Sekarang</button>
          <button className="btn-secondary">Lihat Jadwal</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
