import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { verifyOtp } from "../api";
import "../App.css";

export default function Verification() {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const phone = localStorage.getItem("phone");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Simple Validation
    if (otp.length < 4) {
      setError("Please enter a valid OTP.");
      return;
    }

    try {
      const res = await verifyOtp(phone, otp);
      localStorage.setItem("token", res.data.token);
      navigate("/welcome");
    } catch (err) {
      setError(err.response?.data?.error || "Invalid OTP");
    }
  };

  return (
    <div className="container">
      <h2>Verification</h2>
      <p style={{ marginBottom: "1rem", color: "#666" }}>
        Enter the code sent to <strong>{phone}</strong>
      </p>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            maxLength={6} 
          />
          {error && <p className="error-msg">{error}</p>}
        </div>
        
        <button type="submit">Verify Code</button>
      </form>
    </div>
  );
}