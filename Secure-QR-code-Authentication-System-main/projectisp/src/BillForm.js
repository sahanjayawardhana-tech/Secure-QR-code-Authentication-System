import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate for navigation
import { doc, setDoc } from "firebase/firestore"; // Import Firestore methods
import { firestore } from "./firebase-config"; // Import Firestore configuration
import "./BillForm.css"; // Import the CSS file

const BillForm = () => {
  const [billNumber, setBillNumber] = useState("");  // State for bill number
  const [customerName, setCustomerName] = useState("");  // State for customer name
  const [amount, setAmount] = useState("");  // State for amount
  const [phoneNumber, setPhoneNumber] = useState("");  // State for phone number
  const [error, setError] = useState("");  // State for error messages
  const navigate = useNavigate();  // Navigation hook

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form data
    if (!billNumber || !customerName || !amount || !phoneNumber) {
      setError("Please fill in all the fields.");
      return;
    }

    const billData = {
      billNumber,
      customerName,
      amount,
      phoneNumber,
      timestamp: new Date().toISOString(),  // Store timestamp when the bill is created
    };

    try {
      // Create a document in Firestore under the 'bills' collection using billNumber as the document ID
      await setDoc(doc(firestore, "bills", billNumber), billData);
      
      // If data is saved successfully, navigate to the payment page
      navigate("/payment-form");  // Corrected navigation to /payment-form
    } catch (error) {
      console.error("Error saving bill data: ", error);
      setError("Error submitting bill data. Please try again.");
    }
  };

  return (
    <div className="bill-form-container">
      <div className="card-form">
        <img src="/logo.PNG" alt="" className="shop-logo" /> {/* Add the logo */}
        <h2>Enter Bill Details</h2>
        {error && <p className="error-message">{error}</p>} {/* Display any error messages */}
        <form onSubmit={handleSubmit} className="bill-form">
          <input
            type="text"
            value={billNumber}
            onChange={(e) => setBillNumber(e.target.value)}
            placeholder="Bill Number"
            className="input-field"
          />
          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Name"
            className="input-field"
          />
           <input
            type="tel"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            placeholder="Phone Number"
            className="input-field"
          />
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Amount (Rupees)"
            className="input-field"
          />
         
          <button type="submit" className="submit-button">Proceed to Pay</button>
        </form>
      </div>
    </div>
  );
};

export default BillForm;
