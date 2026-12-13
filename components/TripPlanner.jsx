import React, { useState } from 'react';
import PaymentOptions from './payment/PaymentOptions.jsx';

const TRIPS_KEY = 'roam-india-trips';

export default function TripPlanner({ place }) {
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  const [travellers, setTravellers] = useState(1);
  const [ticketPrice, setTicketPrice] = useState('');
  const [hotelNights, setHotelNights] = useState(1);
  const [rooms, setRooms] = useState(1);
  const [hotelPrice, setHotelPrice] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [onlinePaymentType, setOnlinePaymentType] = useState('UPI');
  const [error, setError] = useState('');

  const estimatedTotal = (Number(ticketPrice) || 0) * Number(travellers)
    + (Number(hotelPrice) || 0) * Number(hotelNights) * Number(rooms);

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');
    const formData = new FormData(event.currentTarget);
    const trip = {
      id: `${Date.now()}`,
      destination: place.name,
      from: String(formData.get('from') || '').trim(),
      startDate: formData.get('startDate'),
      endDate: formData.get('endDate'),
      travellers: Number(travellers),
      ages: String(formData.get('ages') || '').trim(),
      documentType: formData.get('documentType'),
      transport: formData.get('transport'),
      paymentMethod,
      onlinePaymentType: paymentMethod === 'online' ? onlinePaymentType : '',
      ticketPricePerPerson: Number(ticketPrice) || 0,
      hotel: String(formData.get('hotel') || '').trim(),
      hotelNights: Number(hotelNights),
      rooms: Number(rooms),
      hotelPricePerNight: Number(hotelPrice) || 0,
      notes: String(formData.get('notes') || '').trim(),
      estimatedTotal,
      createdAt: new Date().toISOString(),
    };

    try {
      const trips = JSON.parse(localStorage.getItem(TRIPS_KEY) || '[]');
      localStorage.setItem(TRIPS_KEY, JSON.stringify([trip, ...(Array.isArray(trips) ? trips : [])]));
      setSaved(true);
    } catch {
      setError('This trip could not be saved in this browser. Please try again.');
    }
  };

  return (
    <section className="trip-planner">
      <button className="button button-dark trip-create-button" type="button" aria-expanded={open} onClick={() => { setOpen((current) => !current); setSaved(false); setError(''); }}>
        {open ? 'Close trip planner' : 'Create a trip'} <span aria-hidden="true">{open ? '−' : '↗'}</span>
      </button>
      {open && <form className="contact-form trip-form" onSubmit={handleSubmit} onChange={() => setSaved(false)}>
        <h2>Plan your {place.name} trip</h2>
        <p className="trip-form-note">Add your travel details and budget estimates. Prices are for planning only and aren’t live quotes.</p>
        <div className="trip-fields">
          <label>From<input name="from" type="text" placeholder="City or starting point" required /></label>
          <label>To<input name="to" type="text" value={place.name} readOnly /></label>
          <label>Travel date<input name="startDate" type="date" required /></label>
          <label>Return date<input name="endDate" type="date" required /></label>
          <label>Number of travelers<input type="number" min="1" max="20" value={travellers} onChange={(event) => setTravellers(event.target.value)} required /></label>
          <label>Traveler ages<input name="ages" type="text" placeholder="e.g. 34, 31, 8" required /></label>
          <label>Document type<select name="documentType" defaultValue="Not decided"><option>Not decided</option><option>Passport</option><option>Government-issued ID</option><option>Other</option></select></label>
          <label>Travel by<select name="transport" defaultValue="Train"><option>Train</option><option>Flight</option><option>Bus</option><option>Car</option><option>Other</option></select></label>
          <label>Ticket estimate per traveler<input type="number" min="0" step="0.01" value={ticketPrice} onChange={(event) => setTicketPrice(event.target.value)} placeholder="₹ 0" /></label>
          <label>Hotel name (optional)<input name="hotel" type="text" placeholder="Hotel or stay" /></label>
          <label>Hotel nights<input type="number" min="0" max="60" value={hotelNights} onChange={(event) => setHotelNights(event.target.value)} required /></label>
          <label>Rooms<input type="number" min="1" max="20" value={rooms} onChange={(event) => setRooms(event.target.value)} required /></label>
          <label>Hotel estimate per room / night<input type="number" min="0" step="0.01" value={hotelPrice} onChange={(event) => setHotelPrice(event.target.value)} placeholder="₹ 0" /></label>
          <label className="trip-notes-field">Other details<textarea name="notes" rows="3" placeholder="Preferences, accessibility needs, or other plans" /></label>
        </div>
        <p className="trip-estimate">Estimated tickets + hotel: <strong>₹{estimatedTotal.toLocaleString('en-IN')}</strong></p>
        <PaymentOptions
          method={paymentMethod}
          onlineType={onlinePaymentType}
          onMethodChange={setPaymentMethod}
          onOnlineTypeChange={setOnlinePaymentType}
        />
        <p className="trip-form-note">For your safety, don’t enter card details, UPI PINs, passwords, OTPs, or passport and ID numbers.</p>
        <button className="button button-dark" type="submit">Save this trip <span aria-hidden="true">↗</span></button>
        {saved && <p className="form-success" role="status">Trip plan saved in this browser. {paymentMethod === 'online' ? 'Payment is still pending and has not been processed.' : 'No payment was processed.'} You can revise the details and save an updated plan.</p>}
        {error && <p className="login-error" role="alert">{error}</p>}
      </form>}
    </section>
  );
}
