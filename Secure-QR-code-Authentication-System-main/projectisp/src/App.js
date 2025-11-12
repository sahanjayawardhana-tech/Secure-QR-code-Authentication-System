import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import BillForm from "./BillForm";
import PaymentForm from "./PaymentForm";
import AdminPanel from "./AdminPanel";
import PinEntry from "./PinEntry";  // Import PinEntry
import ProtectedRoute from "./ProtectedRoute";
import AdminLogin from "./AdminLogin";  // Import AdminLogin

function App() {
  const [authenticated, setAuthenticated] = useState(false);  // State to track admin login status

  return (
    <Router>
      <Routes>
        {/* Default route should go to PinEntry */}
        <Route path="/" element={<PinEntry />} />
        
        {/* Admin Login route */}
        <Route path="/admin-login" element={<AdminLogin setAuthenticated={setAuthenticated} />} />
     
        
        {/* Protected admin panel */}
        <Route
          path="/admin"
          element={authenticated ? <AdminPanel /> : <AdminLogin setAuthenticated={setAuthenticated} />}
        />
        
        {/* BillForm page appears only after the pin entry is correct */}
        <Route path="/bill-form" element={<BillForm />} />
        
        {/* Protect PaymentForm route by checking for pin */}
        <Route
          path="/payment-form"
          element={<ProtectedRoute component={PaymentForm} redirectTo="/" />}
        />
      </Routes>
    </Router>
  );
}

export default App;
