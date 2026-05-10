import React from 'react';
import './BookingForm.css';

const BookingForm = () => {
  return (
    <div className="booking-container container">
      <div className="booking-card glass-card animate-fade-in">
        <div className="booking-tabs">
          <button className="tab active">Sekali Jalan</button>
          <button className="tab">Pulang Pergi</button>
        </div>
        <div className="booking-inputs">
          <div className="input-group">
            <label>Asal</label>
            <input type="text" placeholder="Stasiun Asal" defaultValue="Gambir (GMR)" />
          </div>
          <div className="input-group">
            <label>Tujuan</label>
            <input type="text" placeholder="Stasiun Tujuan" defaultValue="Yogyakarta (YK)" />
          </div>
          <div className="input-group">
            <label>Tanggal Pergi</label>
            <input type="date" defaultValue="2024-05-10" />
          </div>
          <div className="input-group">
            <label>Penumpang</label>
            <div className="passenger-input">
              <span>1 Dewasa, 0 Bayi</span>
            </div>
          </div>
          <button className="btn-search">Cari Tiket</button>
        </div>
      </div>
    </div>
  );
};

export default BookingForm;
