import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate for navigation
import { doc, setDoc } from "firebase/firestore"; // Import Firestore methods
import { firestore } from "./firebase-config"; // Import Firestore configuration

const BillForm = () => {
  const [billNumber, setBillNumber] = useState("");  // State for bill number
  const [customerName, setCustomerName] = useState("");  // State for customer name
  const [amount, setAmount] = useState("");  // State for amount
  const [error, setError] = useState("");  // State for error messages
  const navigate = useNavigate();  // Navigation hook

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form data
    if (!billNumber || !customerName || !amount) {
      setError("Please fill in all the fields.");
      return;
    }

    const billData = {
      billNumber,
      customerName,
      amount,
      timestamp: new Date().toISOString(),  // Store timestamp when the bill is created
    };

    try {
      // Create a document in Firestore under the 'bills' collection using billNumber as the document ID
      await setDoc(doc(firestore, "bills", billNumber), billData);
      
      // If data is saved successfully, navigate to the payment page
      navigate("/payment");  // Redirect to the payment page
    } catch (error) {
      console.error("Error saving bill data: ", error);
      setError("Error submitting bill data. Please try again.");
    }
  };

  return (
    <div>
      <h2>Enter Bill Details</h2>
      {error && <p style={{ color: "red" }}>{error}</p>} {/* Display any error messages */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={billNumber}
          onChange={(e) => setBillNumber(e.target.value)}
          placeholder="Bill Number"
        />
        <input
          type="text"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          placeholder="Customer Name"
        />
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Amount"
        />
        <button type="submit">Proceed to Pay</button>
      </form>
    </div>
  );
};

export default BillForm;
