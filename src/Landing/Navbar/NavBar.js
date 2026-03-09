import React, { useState, useEffect } from "react";
import "./NavBar.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import LoginModal from "../Logs/LoginModal";
import SignupModal from "../Logs/SignupModal";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const [showLogin, setShowLogin] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserName("");
  };

  return (
    <>
      <nav className={`noir-navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="container d-flex align-items-center justify-content-between">
          <div className="d-none d-md-flex align-items-center gap-1">
            <a href="#collections" className="noir-nav-link">Collections</a>
            <a href="#editorial" className="noir-nav-link">Editorial</a>
            <a href="#about" className="noir-nav-link">About</a>
          </div>

          <a href="#" className="noir-brand">NOIR</a>

          <div className="d-flex align-items-center gap-3">
            {!isLoggedIn ? (
              <button className="btn btn-noir" onClick={() => setShowLogin(true)}>
                Login
              </button>
            ) : (
              <div className="d-flex align-items-center gap-2">
                <span className="user-badge">Welcome, {userName}</span>
                <button className="btn btn-noir-outline" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            )}
            <button
              className="btn d-md-none p-1"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#mobileMenu"
              aria-label="Toggle navigation"
            >
              <i className="bi bi-list fs-4"></i>
            </button>
          </div>
        </div>

        <div className="collapse mt-3" id="mobileMenu">
          <div className="d-flex flex-column gap-2 pb-2">
            <a href="#collections" className="noir-nav-link">Collections</a>
            <a href="#editorial" className="noir-nav-link">Editorial</a>
            <a href="#about" className="noir-nav-link">About</a>
          </div>
        </div>
      </nav>

      {/* Reusable Modals */}
      <LoginModal
        show={showLogin}
        onClose={() => setShowLogin(false)}
        onSwitch={() => {
          setShowLogin(false);
          setShowSignUp(true);
        }}
        onLogin={(name) => {
          setUserName(name);
          setIsLoggedIn(true);
        }}
      />

      <SignupModal
        show={showSignUp}
        onClose={() => setShowSignUp(false)}
        onSwitch={() => {
          setShowSignUp(false);
          setShowLogin(true);
        }}
        onSignUp={(name) => {
          setUserName(name);
          setIsLoggedIn(true);
        }}
      />
    </>
  );
};

export default Navbar;
