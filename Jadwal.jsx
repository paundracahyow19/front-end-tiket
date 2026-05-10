import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './Jadwal.css';

const Jadwal = () => {
  const scheduleData = [
    {
      no: 1,
      nama: "Mutiara Timur",
      relasi: "Ketapang - Yogyakarta",
      kelas: "Eksekutif & Ekonomi",
      berangkat: "09:00",
      datang: "20:30",
      status: "Beroperasi"
    },
    {
      no: 2,
      nama: "Probowangi",
      relasi: "Ketapang - Surabaya Gubeng",
      kelas: "Ekonomi",
      berangkat: "05:30",
      datang: "12:30",
      status: "Beroperasi"
    },
    {
      no: 3,
      nama: "Sri Tanjung",
      relasi: "Ketapang - Lempuyangan",
      kelas: "Ekonomi",
      berangkat: "07:00",
      datang: "20:15",
      status: "Beroperasi"
    },
    {
      no: 4,
      nama: "Tawang Alun",
      relasi: "Ketapang - Malang Kota Lama",
      kelas: "Ekonomi",
      berangkat: "05:45",
      datang: "13:45",
      status: "Beroperasi"
    },
    {
      no: 5,
      nama: "Wijayakusuma",
      relasi: "Ketapang - Cilacap",
      kelas: "Eksekutif & Ekonomi",
      berangkat: "11:00",
      datang: "02:15",
      status: "Beroperasi"
    },
    {
      no: 6,
      nama: "Blambangan Ekspres",
      relasi: "Ketapang - Jakarta Pasar Senen",
      kelas: "Eksekutif & Ekonomi",
      berangkat: "14:40",
      datang: "04:40",
      status: "Beroperasi"
    },
    {
      no: 7,
      nama: "Pandanwangi",
      relasi: "Ketapang - Jember",
      kelas: "Ekonomi Lokal",
      berangkat: "10:00",
      datang: "12:30",
      status: "Beroperasi"
    }
  ];

  return (
    <div className="jadwal-page">
      <Navbar />
      <div className="jadwal-container">
        <header className="jadwal-header">
          <h1>Jadwal Kereta Api DAOP 9</h1>
          <p>Daftar jadwal keberangkatan dan kedatangan kereta api di wilayah DAOP 9 Jember.</p>
        </header>

        <div className="schedule-table-container">
          <table className="schedule-table">
            <thead>
              <tr>
                <th>No</th>
                <th>Nama Kereta</th>
                <th>Relasi</th>
                <th>Kelas</th>
                <th>Berangkat</th>
                <th>Datang</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {scheduleData.map((item) => (
                <tr key={item.no}>
                  <td>{item.no}</td>
                  <td className="train-name">{item.nama}</td>
                  <td>{item.relasi}</td>
                  <td>{item.kelas}</td>
                  <td><span className="time-badge">{item.berangkat}</span></td>
                  <td><span className="time-badge datang">{item.datang}</span></td>
                  <td><span className="status-badge">{item.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <section className="daop9-info">
          <h2>Tentang DAOP 9 Jember</h2>
          <p>
            Daerah Operasi IX Jember atau disingkat dengan Daop 9 Jember adalah salah satu daerah operasi perkeretaapian Indonesia, 
            di bawah lingkungan PT Kereta Api Indonesia (Persero) yang berada di bawah Direksi Operasi di Jakarta. 
            Daop 9 Jember memiliki wilayah kerja dari Stasiun Pasuruan sampai Stasiun Ketapang di Banyuwangi.
          </p>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default Jadwal;
