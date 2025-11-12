import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const PaymentForm = () => {
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expireDate, setExpireDate] = useState("");
  const [cvv, setCvv] = useState("");
  const navigate = useNavigate();

  const handlePayment = (e) => {
    e.preventDefault();
    // In a real-world scenario, send payment info to payment gateway here
    const paymentData = { cardName, cardNumber, expireDate, cvv };
    console.log("Payment details submitted", paymentData);

    // Redirect to success page or confirmation
    navigate("/success");
  };

  return (
    <div>
      <h2>Enter Payment Details</h2>
      <form onSubmit={handlePayment}>
        <input
          type="text"
          value={cardName}
          onChange={(e) => setCardName(e.target.value)}
          placeholder="Name on Card"
        />
        <input
          type="text"
          value={cardNumber}
          onChange={(e) => setCardNumber(e.target.value)}
          placeholder="Card Number"
        />
        <input
          type="text"
          value={expireDate}
          onChange={(e) => setExpireDate(e.target.value)}
          placeholder="Expiry Date (MM/YY)"
        />
        <input
          type="text"
          value={cvv}
          onChange={(e) => setCvv(e.target.value)}
          placeholder="CVV"
        />
        <button type="submit">Pay</button>
      </form>
    </div>
  );
};

export default PaymentForm;
