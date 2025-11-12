import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase-config";
import { useNavigate } from "react-router-dom";  // Importing useNavigate for redirecting after login
import "./AdminLogin.css";  // Import the CSS file

const AdminLogin = ({ setAuthenticated }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");  // For displaying error messages
  const navigate = useNavigate();  // Initialize navigation

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");  // Reset error before new login attempt

    try {
      await signInWithEmailAndPassword(auth, email, password);  // Sign in with Firebase Authentication
      setAuthenticated(true);  // Set authenticated state to true after successful login
      navigate("/admin");  // Redirect to Admin Panel after login
    } catch (error) {
      setError("Invalid email or password.");  // Display error if login fails
    }
  };

  return (
    <div className="admin-login-container">
      <div className="card-form">
        <h2>Admin Login</h2>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Admin Email"
            className="input-field"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="input-field"
          />
          <button type="submit" className="submit-button">Login</button>
        </form>
        {error && <p className="error-message">{error}</p>} {/* Display error message */}
      </div>
    </div>
  );
};

export default AdminLogin;
