import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { requestOtp } from "../api";
import "../App.css"; 

export default function Login() {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validatePhone = (number) => {
    const phoneRegex = /^[0-9]{10}$/;
    return phoneRegex.test(number);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // Clear previous errors

    // Client-Side Validation
    if (!validatePhone(phone)) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    setLoading(true);
    try {
      await requestOtp(phone);
      localStorage.setItem("phone", phone);
      navigate("/verify");
    } catch (err) {
      // Handle backend errors (like "Blocked")
      setError(err.response?.data?.error || "Error requesting OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h2>Sign In</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="phone">Phone Number</label>
          <input
            id="phone"
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            disabled={loading}
          />
          {/* Conditional Error Display */}
          {error && <p className="error-msg">{error}</p>}
        </div>
        
        <button type="submit" disabled={loading}>
          {loading ? "Sending..." : "Request OTP"}
        </button>
      </form>
    </div>
  );
}