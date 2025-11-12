import React, { useState, useEffect } from "react";
import { doc, getDoc, setDoc, collection, getDocs } from "firebase/firestore";
import { firestore } from "./firebase-config";
import "./AdminPanel.css";  // Import CSS for styling

const AdminPanel = () => {
  const [currentPin, setCurrentPin] = useState("");
  const [timestamp, setTimestamp] = useState("");
  const [bills, setBills] = useState([]); // State to hold bill data
  const [loading, setLoading] = useState(true); // Loading state for fetching bills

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
    }
  };

  // Fetch all bill data from Firestore
  const fetchBills = async () => {
    try {
      const billsCollection = collection(firestore, "bills");
      const billSnapshot = await getDocs(billsCollection);
      const billList = billSnapshot.docs.map((doc) => doc.data()); // Extracting data from Firestore documents
      setBills(billList); // Set the bills in the state
      setLoading(false); // Set loading to false after fetching data
    } catch (error) {
      console.error("Error fetching bills:", error);
      setLoading(false); // Set loading to false even if there's an error
    }
  };

  // Set an interval to update the pin every 2 minutes
  useEffect(() => {
    // Fetch current pin and bill details when the component loads
    fetchCurrentPin();
    fetchBills();

    // Update pin every 2 minutes
    const interval = setInterval(() => {
      updatePin();
    }, 120000); // 120000 milliseconds = 2 minutes

    // Clean up the interval on component unmount
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="admin-panel-container">
      <h2>Admin Panel</h2>
      <div className="admin-pin-section">
        <p><h2>Current Pin: {currentPin}</h2></p>
        <p>Last Updated: {timestamp}</p>
        <button onClick={updatePin}>Update Pin</button>
      </div>

      <h3>Customer Bill Details</h3>
      {loading ? (
        <p>Loading...</p> // Show a loading message until the data is fetched
      ) : (
        <table className="bill-details-table">
          <thead>
            <tr>
              <th>Bill Number</th>
              <th>Customer Name</th>
              <th>Phone Number</th>
              <th>Amount (Rupees)</th>
              <th>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {bills.map((bill, index) => (
              <tr key={index}>
                <td>{bill.billNumber}</td>
                <td>{bill.customerName}</td>
                <td>{bill.phoneNumber}</td>
                <td>{bill.amount}</td>
                <td>{new Date(bill.timestamp).toLocaleString()}</td> {/* Format timestamp */}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminPanel;
