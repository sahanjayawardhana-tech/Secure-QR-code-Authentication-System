import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { firestore } from "./firebase-config";
import "./PinEntry.css";  // Import the CSS file

const PinEntry = () => {
  const [pin, setPin] = useState("");
  const [pinError, setPinError] = useState("");
  const navigate = useNavigate();

  const handlePinConfirm = async () => {
    if (pin.length === 4) {
      const pinRef = doc(firestore, "admin_pins", "current_pin");
      try {
        const docSnap = await getDoc(pinRef);
        if (docSnap.exists()) {
          const storedPin = docSnap.data().current_pin;
          if (pin === storedPin) {
            localStorage.setItem("adminPin", pin);
            navigate("/bill-form");  // Redirect to BillForm after successful pin entry
          } else {
            setPinError("Incorrect pin. Please try again.");
          }
        } else {
          setPinError("Admin pin not found in the database.");
        }
      } catch (error) {
        console.error("Error fetching admin pin:", error);
        setPinError("There was an error validating the pin.");
      }
    } else {
      setPinError("Please enter a 4-digit pin.");
    }
  };

  return (
    <div className="pin-entry-container">
      <div className="card-form">
        <h2>Enter the Pin</h2>
     
        <input
          type="password"
          value={pin}
          onChange={(e) => setPin(e.target.value)}
          maxLength="4"
          placeholder="****"
          className="input-field"
        />
        <button onClick={handlePinConfirm} className="confirm-button">Confirm</button>
        {pinError && <p className="error-message">{pinError}</p>}
      </div>
    </div>
  );
};

export default PinEntry;
