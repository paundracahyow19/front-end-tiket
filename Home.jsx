import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import BookingForm from '../components/BookingForm';
import Footer from '../components/Footer';
import kai2 from '../assets/kai2.png';
import kai3 from '../assets/kai3.png';
import kai4 from '../assets/kai4.png';

const Home = () => {
  return (
    <div className="home-page">
      <Navbar />
      <Hero />
      <BookingForm />
      
      <section className="destinations container" style={{ padding: '8rem 0 4rem' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '3rem' }}>
          Destinasi <span className="text-gradient">Terpopuler</span>
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          <DestCard image={kai2} city="Yogyakarta" price="Mulai Rp 350rb" />
          <DestCard image={kai3} city="Bandung" price="Mulai Rp 150rb" />
          <DestCard image={kai4} city="Surabaya" price="Mulai Rp 450rb" />
        </div>
      </section>

      <section className="daop-banner container" style={{ padding: '4rem 0' }}>
        <div style={{ 
          background: 'linear-gradient(135deg, #1e40af 0%, #1e3a8a 100%)', 
          borderRadius: '24px', 
          padding: '3rem', 
          color: 'white',
          textAlign: 'center',
          boxShadow: '0 20px 40px rgba(30, 64, 175, 0.2)'
        }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Cek Jadwal Kereta Api DAOP 9</h2>
          <p style={{ opacity: '0.9', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
            Dapatkan informasi lengkap mengenai jadwal keberangkatan dan kedatangan kereta api di wilayah Jember dan sekitarnya.
          </p>
          <a href="/jadwal" style={{ 
            display: 'inline-block',
            backgroundColor: 'white', 
            color: '#1e40af', 
            padding: '0.8rem 2rem', 
            borderRadius: '12px', 
            fontWeight: '700',
            textDecoration: 'none',
            transition: 'transform 0.3s ease'
          }}
          onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
          onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
          >
            Lihat Jadwal Lengkap
          </a>
        </div>
      </section>

      <section className="features container" style={{ padding: '4rem 0 8rem' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '3rem' }}>
          Kenapa Memilih <span className="text-gradient">Paundra Ekspres?</span>
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <FeatureCard 
            icon="🚅" 
            title="Kecepatan Tinggi" 
            desc="Waktu tempuh lebih singkat dengan kereta api modern berteknologi terbaru."
          />
          <FeatureCard 
            icon="🛋️" 
            title="Kenyamanan Maksimal" 
            desc="Kursi ergonomis dengan ruang kaki luas untuk kenyamanan selama perjalanan."
          />
          <FeatureCard 
            icon="🔒" 
            title="Keamanan Terjamin" 
            desc="Sistem keamanan tingkat tinggi dan protokol kesehatan yang ketat."
          />
        </div>
      </section>

      <Footer />
    </div>
  );
};

const DestCard = ({ image, city, price }) => (
  <div className="glass-card" style={{ overflow: 'hidden', transition: 'var(--transition)' }}>
    <img src={image} alt={city} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
    <div style={{ padding: '1.5rem' }}>
      <h3 style={{ marginBottom: '0.5rem' }}>{city}</h3>
      <p style={{ color: 'var(--secondary)', fontWeight: '700' }}>{price}</p>
    </div>
  </div>
);

const FeatureCard = ({ icon, title, desc }) => (
  <div className="glass-card" style={{ padding: '2rem', textAlign: 'center', transition: 'var(--transition)' }}>
    <div style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>{icon}</div>
    <h3 style={{ marginBottom: '1rem', color: 'var(--primary)' }}>{title}</h3>
    <p style={{ color: 'var(--text-light)' }}>{desc}</p>
  </div>
);

export default Home;
