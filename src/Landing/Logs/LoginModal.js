import React from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const LoginModal = ({ show, onClose, onSwitch, onLogin }) => {
  const navigate = useNavigate();

  if (!show) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();

    const email = e.target.email.value.trim();
    const password = e.target.password.value.trim();

    if (!email || !password) {
      alert("Please fill in both fields.");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Login successful!");

        onLogin(data.name || email.split("@")[0]);
        onClose();

        navigate("/Products"); // ✅ REDIRECT HERE
      } else {
        alert(data.message || "Invalid email or password.");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Could not connect to the server. Make sure your backend is running.");
    }
  };

  return (
    <div
      className="modal fade show d-block"
      tabIndex="-1"
      style={{ background: "rgba(0,0,0,0.5)" }}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <div>
              <h5
                className="modal-title"
                style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem" }}
              >
                Welcome Back
              </h5>
              <p style={{ fontSize: "0.8rem", color: "#737373", margin: 0 }}>
                Sign in to your NOIR account
              </p>
            </div>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>

          <div className="modal-body">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label noir-label">Email</label>
                <input
                  type="email"
                  name="email"
                  className="form-control noir-input"
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label noir-label">Password</label>
                <input
                  type="password"
                  name="password"
                  className="form-control noir-input"
                  placeholder="Enter your password"
                  required
                />
              </div>

              <button type="submit" className="btn btn-noir w-100 py-2 mb-3">
                Sign In
              </button>
            </form>
          </div>

          <div className="modal-footer justify-content-center">
            <p style={{ fontSize: "0.85rem", color: "#737373", margin: 0 }}>
              Don’t have an account?{" "}
              <button className="toggle-link" onClick={onSwitch}>
                Create one
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;