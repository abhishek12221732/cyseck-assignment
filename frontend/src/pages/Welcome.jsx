import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMe } from "../api";
import "../App.css";

export default function Welcome() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    
    // Redirect to login if no token is found
    if (!token) {
      navigate("/");
      return;
    }

    getMe(token)
      .then((res) => {
        setUser(res.data.user);
        setLoading(false);
      })
      .catch(() => {
        // If token is invalid (or server restarted), clear it and go to login
        localStorage.removeItem("token");
        navigate("/");
      });
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("phone");
    navigate("/");
  };

  if (loading) {
    return <div className="container"><p>Loading...</p></div>;
  }

  return (
    <div className="container">
      <div style={{ marginBottom: "1rem" }}>
        <span style={{ fontSize: "3rem", color: "#28a745" }}>&#10004;</span>
      </div>
      
      <h2 className="success-msg" style={{ color: "#333", marginBottom: "0.5rem" }}>
        Welcome!
      </h2>
      
      <p style={{ color: "#666", marginBottom: "2rem" }}>
        You have successfully logged in.
      </p>



      <button 
        onClick={handleLogout} 
        style={{ backgroundColor: "#6c757d" }} 
      >
        Logout
      </button>
    </div>
  );
}