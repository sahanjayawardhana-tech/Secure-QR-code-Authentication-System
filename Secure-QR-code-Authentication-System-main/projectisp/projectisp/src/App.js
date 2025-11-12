import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import BillForm from "./BillForm"; // Import BillForm component
import PaymentForm from "./PaymentForm"; // Import PaymentForm component
import AdminPanel from "./AdminPanel"; // Import AdminPanel component
import PinEntry from "./PinEntry"; // Import PinEntry component
import ProtectedRoute from "./ProtectedRoute"; // Import ProtectedRoute component

function App() {
  return (
    <Router>
      <Routes>
        {/* Route for PinEntry only if there's no pin in localStorage */}
        <Route path="/pin-entry" element={<PinEntry />} />

        {/* Route for BillForm */}
        <Route path="/" element={<BillForm />} />

        {/* Admin Panel - No pin required */}
        <Route path="/admin" element={<AdminPanel />} />

        {/* Protect PaymentForm route by checking for pin */}
        <Route path="/payment" element={<PinEntry />} />

        {/* Protected PaymentForm Route */}
        <Route path="/payment-form" element={<ProtectedRoute component={PaymentForm} redirectTo="/payment" />} />
      </Routes>
    </Router>
  );
}

export default App;
