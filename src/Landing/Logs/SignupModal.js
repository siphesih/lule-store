import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const SignupModal = ({ show, onClose, onSwitch, onSignUp }) => {
  if (!show) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = e.target.name.value.trim();
    const email = e.target.email.value.trim();
    const password = e.target.password.value.trim();

    // Basic frontend validation
    if (!name || !email || !password) {
      alert("Please fill in all fields.");
      return;
    }

    try {
      // 🔹 Send data to your C# backend
      const response = await fetch("https://localhost:7133/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Account created successfully!");
        onSignUp(name); // updates the navbar or UI
        onClose(); // closes the modal
      } else {
        alert(data.message || "Signup failed. Please try again.");
      }
    } catch (error) {
      console.error("Signup error:", error);
      alert("Could not connect to the server. Please make sure your backend is running.");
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
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "1.5rem",
                }}
              >
                Join NOIR
              </h5>
              <p
                style={{ fontSize: "0.8rem", color: "#737373", margin: 0 }}
              >
                Create your account
              </p>
            </div>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>

          <div className="modal-body">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label noir-label">Full Name</label>
                <input
                  type="text"
                  name="name"
                  className="form-control noir-input"
                  placeholder="Your full name"
                  required
                />
              </div>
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
                  placeholder="Create a password"
                  required
                />
              </div>
              <button
                type="submit"
                className="btn btn-noir w-100 py-2 mb-3"
              >
                Create Account
              </button>
            </form>
          </div>

          <div className="modal-footer justify-content-center">
            <p
              style={{
                fontSize: "0.85rem",
                color: "#737373",
                margin: 0,
              }}
            >
              Already have an account?{" "}
              <button className="toggle-link" onClick={onSwitch}>
                Sign in
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupModal;
