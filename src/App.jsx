import { useState, useRef, useEffect } from 'react'
import BookingForm from './components/BookingForm';
import VoucherTemplate from './components/VoucherTemplate';
import './bg-styles.css';

function App() {
  const [bookingData, setBookingData] = useState({
    guestName: '',
    phoneNumber: '',
    address: '',
    propertyName: '',
    pax: '',
    planType: '',
    checkIn: '',
    checkOut: '',
    totalAmount: '',
    advanceAmount: '',
    balanceAmount: ''
  });

  useEffect(() => {
    // Auto-calculate balance
    const total = parseFloat(bookingData.totalAmount) || 0;
    const advance = parseFloat(bookingData.advanceAmount) || 0;
    const balance = total - advance;
    if (balance !== parseFloat(bookingData.balanceAmount)) {
      setBookingData(prev => ({ ...prev, balanceAmount: balance >= 0 ? balance : 0 }));
    }
  }, [bookingData.totalAmount, bookingData.advanceAmount]);

  const handleInputChange = (name, value) => {
    setBookingData(prev => ({ ...prev, [name]: value }));
  };

  const handlePrint = () => {
    const password = prompt("Enter Password to Print:");
    if (!password) return;

    if (password === 'staycana6605') {
      window.print();
    } else {
      alert("Invalid Password! Print Access Denied.");
    }
  };

  return (
    <div className="app-layout">
      <div className="sidebar">
        <div className="brand">
          <h1>Voucher Generator</h1>
          <p>Fill details to generate PDF</p>
        </div>
        <BookingForm data={bookingData} onChange={handleInputChange} />
        <button className="download-btn" onClick={handlePrint}>
          Print / Save as PDF
        </button>
      </div>

      <div className="preview-area">
        <p className="preview-label">Live Preview</p>
        <div className="preview-scale-wrapper">
          <VoucherTemplate data={bookingData} />
        </div>
      </div>
    </div>
  )
}

export default App
