import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const ProtectedRoute = ({ component: Component, redirectTo, ...rest }) => {
  const navigate = useNavigate();
  const [pinValidated, setPinValidated] = useState(false);

  useEffect(() => {
    const pin = localStorage.getItem("adminPin");
    if (!pin) {
      navigate(redirectTo); // Redirect to PinEntry if no pin is found
    } else {
      setPinValidated(true); // Pin is stored, allow access
    }
  }, [navigate, redirectTo]);

  return pinValidated ? <Component {...rest} /> : null; // Show the component only if pin is validated
};

export default ProtectedRoute;
