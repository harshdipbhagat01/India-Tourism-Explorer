import React from 'react';

function QrPreview() {
  return (
    <div className="upi-preview">
      <div className="qr-placeholder" aria-hidden="true">
        <svg viewBox="0 0 21 21" role="img">
          <rect width="21" height="21" fill="white" />
          <path fill="#18251d" d="M1 1h7v7H1zm2 2v3h3V3zm10-2h7v7h-7zm2 2v3h3V3zM1 13h7v7H1zm2 2v3h3v-3zM10 1h2v2h-2zm0 4h2v3h-2zm-2 5h3v2H8zm5 0h2v2h-2zm4 0h4v2h-4zm-7 3h2v2h-2zm4 0h3v2h-3zm5 0h2v4h-2zm-9 3h2v4h-2zm4 1h2v3h-2zm-2-7h2v2h-2z" />
        </svg>
      </div>
      <div>
        <strong>UPI payment is not connected</strong>
        <p>This sample QR is not scannable. Add a merchant account and payment provider to generate a real payment QR and verify payment completion.</p>
      </div>
    </div>
  );
}

function CardDetails() {
  return (
    <div className="card-payment-fields">
      <label>Cardholder name<input name="cardholderName" type="text" autoComplete="cc-name" placeholder="Name on card" /></label>
      <label>Card number<input name="cardNumber" type="text" inputMode="numeric" autoComplete="cc-number" placeholder="1234 5678 9012 3456" /></label>
      <div className="card-payment-row">
        <label>Expiry date<input name="cardExpiry" type="text" autoComplete="cc-exp" placeholder="MM / YY" /></label>
        <label>Security code<input name="cardSecurityCode" type="password" inputMode="numeric" autoComplete="cc-csc" placeholder="•••" /></label>
      </div>
      <p className="trip-form-note">Demo only: do not enter real card details. These fields are not saved or processed.</p>
    </div>
  );
}

export default function PaymentOptions({ method, onlineType, onMethodChange, onOnlineTypeChange }) {
  return (
    <section className="payment-options" aria-labelledby="payment-options-title">
      <h3 id="payment-options-title">How would you like to pay?</h3>
      <div className="payment-method-options">
        <label>
          <input type="radio" name="paymentMethod" value="cash" checked={method === 'cash'} onChange={() => onMethodChange('cash')} />
          Cash
        </label>
        <label>
          <input type="radio" name="paymentMethod" value="online" checked={method === 'online'} onChange={() => onMethodChange('online')} />
          Online
        </label>
      </div>
      {method === 'online' && (
        <>
          <label className="payment-type-control">
            Online payment type
            <select name="onlinePaymentType" value={onlineType} onChange={(event) => onOnlineTypeChange(event.target.value)}>
              <option value="UPI">UPI</option>
              <option value="Card">Card</option>
            </select>
          </label>
          {onlineType === 'UPI' ? <QrPreview /> : <CardDetails />}
        </>
      )}
      <p className="trip-form-note" role="status">Payment status: not paid. This demo does not process or verify payments, so it cannot show a payment-success message.</p>
    </section>
  );
}
