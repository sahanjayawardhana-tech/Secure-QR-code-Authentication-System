import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { firestore } from "./firebase-config";

const PinEntry = () => {
  const [pin, setPin] = useState("");
  const [pinError, setPinError] = useState("");
  const navigate = useNavigate(); // Hook to navigate after pin entry

  const handlePinConfirm = async () => {
    if (pin.length === 4) {
      const pinRef = doc(firestore, "admin_pins", "current_pin"); // Fetch the current pin
      try {
        const docSnap = await getDoc(pinRef);
        if (docSnap.exists()) {
          const storedPin = docSnap.data().current_pin;
          if (pin === storedPin) {
            localStorage.setItem("adminPin", pin); // Store the correct pin in localStorage
            navigate("/"); // Redirect to BillForm (home page) after successful pin entry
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
    <div>
      <h2>Enter Admin Pin</h2>
      <input
        type="password"
        value={pin}
        onChange={(e) => setPin(e.target.value)} // Update the pin as the user types
        maxLength="4"
        placeholder="Enter Admin Pin"
      />
      <button onClick={handlePinConfirm}>Confirm</button>
      {pinError && <p style={{ color: "red" }}>{pinError}</p>} {/* Display error message if pin is incorrect */}
    </div>
  );
};

export default PinEntry;
