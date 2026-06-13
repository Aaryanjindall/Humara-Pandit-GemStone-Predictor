import React, { useState } from 'react';

export default function BookingModal({ isOpen, onClose, defaultGemName }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    gemstone: defaultGemName || 'Ruby',
    consultType: 'puja', // 'puja', 'kundli', 'remedy'
    date: '',
    timeSlot: 'morning' // 'morning', 'afternoon', 'evening'
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [bookingId, setBookingId] = useState('');

  // Sync default gemstone selection when modal opens
  React.useEffect(() => {
    if (defaultGemName) {
      setFormData(prev => ({ ...prev, gemstone: defaultGemName }));
    }
  }, [defaultGemName, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate booking API call
    const id = "HP-" + Math.floor(100000 + Math.random() * 900000);
    setBookingId(id);
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      gemstone: defaultGemName || 'Ruby',
      consultType: 'puja',
      date: '',
      timeSlot: 'morning'
    });
    setIsSubmitted(false);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass booking-modal-content" onClick={e => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>&times;</button>
        
        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="booking-form">
            <div className="text-center mb-6">
              <span className="form-brand-tag">Humara Pandit Services</span>
              <h3 className="gold-text font-serif">Vedic Puja & Consultation</h3>
              <p className="subtitle">Energize your gemstone or schedule a detailed horoscope analysis with a certified Pandit.</p>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="user-name">Full Name *</label>
                <input 
                  type="text" 
                  id="user-name"
                  required
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter your name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="user-phone">WhatsApp Phone Number *</label>
                <input 
                  type="tel" 
                  id="user-phone"
                  required
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="e.g. +91 9876543210"
                />
              </div>

              <div className="form-group">
                <label htmlFor="user-email">Email Address</label>
                <input 
                  type="email" 
                  id="user-email"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@example.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="select-consult-type">Consultation Type *</label>
                <select 
                  id="select-consult-type"
                  value={formData.consultType}
                  onChange={e => setFormData({ ...formData, consultType: e.target.value })}
                >
                  <option value="puja">Gemstone Consecration Puja (Prana Pratishtha)</option>
                  <option value="kundli">In-Depth Kundli / Horoscope Consultation</option>
                  <option value="remedy">Gemstone & Astrological Remedy Guidance</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="form-gemstone">Target Gemstone</label>
                <input 
                  type="text" 
                  id="form-gemstone"
                  value={formData.gemstone}
                  onChange={e => setFormData({ ...formData, gemstone: e.target.value })}
                  placeholder="e.g. Ruby, Emerald"
                />
              </div>

              <div className="form-group-row">
                <div className="form-group half-width">
                  <label htmlFor="puja-date">Preferred Date *</label>
                  <input 
                    type="date" 
                    id="puja-date"
                    required
                    value={formData.date}
                    onChange={e => setFormData({ ...formData, date: e.target.value })}
                  />
                </div>
                <div className="form-group half-width">
                  <label htmlFor="puja-slot">Preferred Slot *</label>
                  <select 
                    id="puja-slot"
                    value={formData.timeSlot}
                    onChange={e => setFormData({ ...formData, timeSlot: e.target.value })}
                  >
                    <option value="morning">Morning (6:00 AM - 12:00 PM)</option>
                    <option value="afternoon">Afternoon (12:00 PM - 4:00 PM)</option>
                    <option value="evening">Evening (4:00 PM - 9:00 PM)</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="form-actions text-center mt-6">
              <button type="submit" className="btn btn-primary btn-full-width">
                Confirm Booking
              </button>
              <p className="form-disclosure">
                * Note: Your details are encrypted and will only be shared with our verified astrologers.
              </p>
            </div>
          </form>
        ) : (
          <div className="booking-success-message text-center">
            <span className="success-icon">✨</span>
            <h3 className="gold-text font-serif">Booking Confirmed!</h3>
            <p className="booking-id">Booking Reference ID: <strong>{bookingId}</strong></p>
            
            <div className="success-details glass">
              <p>Thank you, <strong>{formData.name}</strong>. Your request for a <strong>{
                formData.consultType === 'puja' ? 'Gemstone Consecration Puja' :
                formData.consultType === 'kundli' ? 'Horoscope Consultation' : 'Remedy Guidance'
              }</strong> on {formData.date} ({formData.timeSlot}) has been scheduled.</p>
              
              <p className="instructions-title mt-4"><strong>Next Steps:</strong></p>
              <ol className="success-steps text-left">
                <li>Our certified Vedic Pandit will reach out to you on <strong>{formData.phone}</strong> via WhatsApp within 2 hours.</li>
                <li>They will coordinate the birth chart verification and details of the online puja call.</li>
              </ol>
            </div>

            <div className="modal-success-actions">
              <button className="btn btn-outline" onClick={handleReset}>
                Book Another Service
              </button>
              <button className="btn btn-primary ml-2" onClick={onClose}>
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
