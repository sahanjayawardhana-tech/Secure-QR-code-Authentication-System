import React, { useState, useEffect } from "react";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { firestore } from "./firebase-config";

const AdminPanel = () => {
  const [currentPin, setCurrentPin] = useState("");
  const [timestamp, setTimestamp] = useState("");
  const [pinError, setPinError] = useState("");

  // Generate a random 4-digit pin
  const generatePin = () => {
    return Math.floor(1000 + Math.random() * 9000).toString(); // 4-digit pin
  };

  // Update pin in Firestore
  const updatePin = async () => {
    const newPin = generatePin();
    const newTimestamp = new Date().toISOString(); // Get current timestamp

    try {
      await setDoc(doc(firestore, "admin_pins", "current_pin"), {
        current_pin: newPin,
        timestamp: newTimestamp,
      });
      setCurrentPin(newPin); // Set the new pin locally
      setTimestamp(newTimestamp); // Set the timestamp locally
    } catch (error) {
      console.error("Error updating pin:", error);
      setPinError("Failed to update pin.");
    }
  };

  // Fetch the current pin from Firestore
  const fetchCurrentPin = async () => {
    try {
      const pinRef = doc(firestore, "admin_pins", "current_pin");
      const docSnap = await getDoc(pinRef);
      if (docSnap.exists()) {
        setCurrentPin(docSnap.data().current_pin); // Set the current pin
        setTimestamp(docSnap.data().timestamp); // Set the timestamp
      } else {
        console.log("No pin found in Firestore.");
      }
    } catch (error) {
      console.error("Error fetching pin:", error);
      setPinError("Failed to fetch pin.");
    }
  };

  // Set an interval to update the pin every 2 minutes
  useEffect(() => {
    // Fetch current pin when the component loads
    fetchCurrentPin();

    // Update pin every 2 minutes
    const interval = setInterval(() => {
      updatePin();
    }, 120000); // 120000 milliseconds = 2 minutes

    // Clean up the interval on component unmount
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h2>Admin Panel</h2>
      <p>Current Pin: {currentPin}</p>
      <p>Last Updated: {timestamp}</p>
      <button onClick={updatePin}>Update Pin</button>
      {pinError && <p style={{ color: "red" }}>{pinError}</p>}
    </div>
  );
};

export default AdminPanel;
