import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Tickets = () => {
  return (
    <div>
      <Navbar />
      <div className="container" style={{ paddingTop: '10rem', paddingBottom: '5rem' }}>
        <h1 style={{ marginBottom: '2rem' }}>Hasil Pencarian Tiket</h1>
        <div className="ticket-results" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <TicketItem 
            train="Paundra Ekspres 01" 
            classType="Eksekutif (H)" 
            time="08:00 - 15:00" 
            price="Rp 450.000" 
            duration="7j 0m"
          />
          <TicketItem 
            train="Paundra Ekspres 05" 
            classType="Eksekutif (AA)" 
            time="10:00 - 17:00" 
            price="Rp 500.000" 
            duration="7j 0m"
          />
          <TicketItem 
            train="Paundra Ekspres 09" 
            classType="Luxury (A)" 
            time="14:00 - 21:00" 
            price="Rp 1.200.000" 
            duration="7j 0m"
          />
        </div>
      </div>
      <Footer />
    </div>
  );
};

const TicketItem = ({ train, classType, time, price, duration }) => (
  <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
    <div>
      <h3 style={{ color: 'var(--primary)' }}>{train}</h3>
      <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>{classType}</p>
    </div>
    <div style={{ textAlign: 'center' }}>
      <p style={{ fontWeight: '700', fontSize: '1.1rem' }}>{time}</p>
      <p style={{ color: 'var(--text-light)', fontSize: '0.8rem' }}>Durasi: {duration}</p>
    </div>
    <div style={{ textAlign: 'right' }}>
      <p style={{ fontWeight: '800', fontSize: '1.25rem', color: 'var(--secondary)' }}>{price}</p>
      <button className="btn-primary" style={{ padding: '0.5rem 1.5rem', marginTop: '0.5rem' }}>Pilih</button>
    </div>
  </div>
);

export default Tickets;
