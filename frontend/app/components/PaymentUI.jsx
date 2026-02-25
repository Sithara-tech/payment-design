"use client";
import { useState } from "react";
import "./payment.css";

export default function PaymentUI() {
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [expiryMonth, setExpiryMonth] = useState("");
  const [expiryYear, setExpiryYear] = useState("");
  const [cvv, setCvv] = useState("");
  const [flip, setFlip] = useState(false);
  const isCardValid = cardNumber.replace(/\s/g, "").length === 16;
  const isMonthValid = expiryMonth >= 1 && expiryMonth <= 12;
  const isYearValid = expiryYear.length === 2;
  const isCvvValid = cvv.length === 3;

  const isFormValid = isCardValid && isMonthValid && isYearValid && isCvvValid;
  const [isFlipped, setIsFlipped] = useState(false);

  const handlePayment = async () => {
    try {
      const response = await fetch("http://localhost:4000/payments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          cardNumber: cardNumber.replace(/\s/g, ""),
          cardName,
          expiryMonth,
          expiryYear,
          cvv,
        }),
      });

      const data = await response.json();
      alert(data.message || "Payment successful ✅");
    } catch (error) {
      alert("Payment failed ❌");
    }
  };



  return (
    <div className="container">
      {/* CARD */}
      <div className="card-container">
        <div className={`card-wrapper ${isFlipped ? "flip" : ""}`}>
          {/* FRONT */}
          <div className="card-face card-front">
            <div className="card-header">
              <div className="chip"></div>
              <div className="card-logo">VISA</div>
            </div>

            <div className="card-number">
              {cardNumber || "#### #### #### ####"}
            </div>

            <div className="card-details">
              <div>
                <div className="label">Card Holder</div>
                <div className="info">{cardName || "FULL NAME"}</div>
              </div>

              <div>
                <div className="label">Expires</div>
                <div className="info">
                  {expiryMonth || "MM"}/{expiryYear || "YY"}
                </div>
              </div>
            </div>
          </div>

          {/* BACK */}
          <div className="card-face card-back">
            <div className="magnetic-strip"></div>

            <div className="signature-area">
              <div className="cvv-box">{cvv || "***"}</div>
            </div>

            <div className="back-logo">VISA</div>
          </div>
        </div>
      </div>

      {/* FORM */}
      <div className="checkout-form">
        <h2>Payment Details</h2>

        <div className="input-group">
          <label>Card Number</label>
          <input
            type="text"
            maxLength={19}
            placeholder="1234 5678 9012 3456"
            value={cardNumber}
            onChange={(e) => {
              let value = e.target.value.replace(/\D/g, "");
              value = value.match(/.{1,4}/g)?.join(" ") || "";
              setCardNumber(value);
            }}
          />
        </div>

        <div className="input-group">
          <label>Card Holder</label>
          <input
            type="text"
            placeholder="Your Name"
            value={cardName}
            onChange={(e) => setCardName(e.target.value)}
          />
        </div>

        <div className="row">
          <div className="input-group small">
            <label>MM</label>
            <input
              type="text"
              maxLength={2}
              placeholder="MM"
              value={expiryMonth}
              onChange={(e) =>
                setExpiryMonth(e.target.value.replace(/\D/g, ""))
              }
            />
          </div>

          <div className="input-group small">
            <label>YY</label>
            <input
              type="text"
              maxLength={2}
              placeholder="YY"
              value={expiryYear}
              onChange={(e) => setExpiryYear(e.target.value.replace(/\D/g, ""))}
            />
          </div>
        </div>

        {/* CVV — separate */}
        <div className="input-group cvv">
          <label>CVV</label>
          <input
            type="password"
            maxLength={3}
            placeholder="123"
            value={cvv}
            onChange={(e) => setCvv(e.target.value.replace(/\D/g, ""))}
            onFocus={() => setIsFlipped(true)}
            onBlur={() => setIsFlipped(false)}
          />
        </div>

        <button
          className="pay-btn"
          disabled={!isFormValid}
          onClick={handlePayment}
        >
          Pay Now
        </button>
      </div>
    </div>
  );
}
