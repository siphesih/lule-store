import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./App.css";
import "./products.css";

// Updated product data with corrected image paths
const PRODUCTS = [
  {
    id: 1,
    category: "dresses",
    name: "Floral Midi Dress",
    price: 950,
    oldPrice: 1200,
    colors: ["#f5c6cb", "#fff"],
    badge: "New",
    img: "/images/dress_1.jpg",
  },
  {
    id: 2,
    category: "tops",
    name: "Silk Blouse",
    price: 680,
    oldPrice: null,
    colors: ["#fff", "#000", "#c8b8a0"],
    badge: null,
    img: "/images/top_1.jpg",
  },
  {
    id: 3,
    category: "bottoms",
    name: "High-Waist Jeans",
    price: 780,
    oldPrice: 850,
    colors: ["#3b6ea5", "#000"],
    badge: null,
    img: "/images/botton_1.jpg", // fix typo: botton → bottom
  },
  {
    id: 4,
    category: "accessories",
    name: "Leather Handbag",
    price: 1450,
    oldPrice: 1600,
    colors: ["#000", "#6b4423"],
    badge: "Limited",
    img: "/images/accessories_1.jpg",
  },
];

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("featured");
  const [toastMsg, setToastMsg] = useState("");
  const [scrolled, setScrolled] = useState(false);

  // Move filteredProducts definition BEFORE the useEffect that uses it
  const filteredProducts = PRODUCTS.filter(
    (p) => filter === "all" || p.category === filter
  ).sort((a, b) => {
    if (sort === "price-low") return a.price - b.price;
    if (sort === "price-high") return b.price - a.price;
    if (sort === "newest") return b.id - a.id;
    return 0;
  });

  // Handle scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Animation on scroll - now filteredProducts is defined
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".fade-up").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [filteredProducts]); // This is now safe

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 2000);
  };

  const handleSignIn = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    setCurrentUser({ name: email.split("@")[0], email });
    e.target.reset();
    
    // Close modal using vanilla JavaScript
    const modal = document.getElementById("loginModal");
    if (modal) {
      modal.classList.remove("show");
      modal.style.display = "none";
      document.body.classList.remove("modal-open");
      const backdrop = document.querySelector(".modal-backdrop");
      if (backdrop) backdrop.remove();
    }
    
    showToast(`Welcome back, ${email.split("@")[0]}!`);
  };

  const handleSignUp = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    setCurrentUser({ name, email });
    e.target.reset();
    
    // Close modal using vanilla JavaScript
    const modal = document.getElementById("signupModal");
    if (modal) {
      modal.classList.remove("show");
      modal.style.display = "none";
      document.body.classList.remove("modal-open");
      const backdrop = document.querySelector(".modal-backdrop");
      if (backdrop) backdrop.remove();
    }
    
    showToast(`Account created! Welcome, ${name}!`);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    showToast("Logged out successfully");
  };

  return (
    <div>
      {/* NAVBAR */}
      <nav className={`noir-navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="container d-flex justify-content-between align-items-center">
          <div className="d-none d-md-flex gap-2">
            <a href="/" className="noir-nav-link">
              Home
            </a>
            <a href="/products" className="noir-nav-link active">
              Products
            </a>
            <a href="#editorial" className="noir-nav-link">
              Editorial
            </a>
          </div>

          <a href="/" className="noir-brand">
            NOIR
          </a>

          <div className="d-flex align-items-center gap-3">
            {!currentUser ? (
              <div className="d-flex gap-2">
                <button
                  className="btn btn-noir"
                  data-bs-toggle="modal"
                  data-bs-target="#loginModal"
                >
                  Login
                </button>
                <button
                  className="btn btn-noir-outline"
                  data-bs-toggle="modal"
                  data-bs-target="#signupModal"
                >
                  Sign Up
                </button>
              </div>
            ) : (
              <div className="d-flex align-items-center gap-3">
                <span className="user-badge">
                  <i className="bi bi-person-circle me-2"></i>
                  {currentUser.name}
                </span>
                <button
                  className="btn btn-noir-outline"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* PAGE HEADER */}
      <section className="page-header">
        <div className="container text-center">
          <p className="page-header-label">Spring / Summer 2026</p>
          <h1 className="page-header-title">Our Products</h1>
          <p className="page-header-subtitle">
            Discover our curated collection of luxury essentials, designed for
            the modern wardrobe.
          </p>
        </div>
      </section>

      {/* FILTER BAR */}
      <div className="filter-bar">
        <div className="container py-3 d-flex justify-content-between flex-wrap gap-3">
          <div className="d-flex flex-wrap gap-2">
            {["all", "dresses", "tops", "bottoms", "accessories"].map(
              (cat) => (
                <button
                  key={cat}
                  className={`filter-btn ${filter === cat ? "active" : ""}`}
                  onClick={() => setFilter(cat)}
                >
                  {cat === "all" ? "All Products" : cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              )
            )}
          </div>
          <div className="d-flex align-items-center gap-3">
            <span className="result-count">{filteredProducts.length} Products</span>
            <select
              className="sort-select"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </div>
      </div>

      {/* PRODUCTS GRID */}
      <section className="py-5">
        <div className="container py-3">
          {filteredProducts.length > 0 ? (
            <div className="row">
              {filteredProducts.map((p) => (
                <div key={p.id} className="col-6 col-lg-3 fade-up">
                  <div className="product-card">
                    <div className="product-img-wrap">
                      {p.badge && <span className="product-badge">{p.badge}</span>}
                      <img 
                        src={p.img} 
                        alt={p.name}
                        onError={(e) => {
                          e.target.src = "https://via.placeholder.com/300x400?text=NOIR";
                        }}
                      />
                      <div className="product-quick-actions">
                        <button
                          className="quick-action-btn"
                          onClick={() => showToast("Quick view coming soon")}
                        >
                          <i className="bi bi-eye"></i>
                        </button>
                        <button
                          className="quick-action-btn"
                          onClick={() => showToast("Added to wishlist")}
                        >
                          <i className="bi bi-heart"></i>
                        </button>
                        <button
                          className="quick-action-btn"
                          onClick={() => showToast("Added to bag")}
                        >
                          <i className="bi bi-bag-plus"></i>
                        </button>
                      </div>
                    </div>
                    <div className="product-info">
                      <p className="product-category">{p.category}</p>
                      <h3 className="product-name">{p.name}</h3>
                      <p className="product-price">
                        ${p.price}
                        {p.oldPrice && (
                          <span className="product-price-old">${p.oldPrice}</span>
                        )}
                      </p>
                      <div className="product-colors">
                        {p.colors.map((c, i) => (
                          <span
                            key={i}
                            className="color-dot"
                            style={{ backgroundColor: c }}
                            title={c}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-5">
              <p className="text-muted">No products found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="noir-footer py-5">
        <div className="container">
          <div className="row">
            <div className="col-md-4 mb-4">
              <h5 className="footer-heading">NOIR</h5>
              <p className="text-muted small">Luxury essentials for the modern wardrobe. Est. 2026</p>
            </div>
            <div className="col-md-2 mb-4">
              <h6 className="footer-heading">Shop</h6>
              <a href="#" className="footer-link">Dresses</a>
              <a href="#" className="footer-link">Tops</a>
              <a href="#" className="footer-link">Bottoms</a>
              <a href="#" className="footer-link">Accessories</a>
            </div>
            <div className="col-md-2 mb-4">
              <h6 className="footer-heading">Company</h6>
              <a href="#" className="footer-link">About</a>
              <a href="#" className="footer-link">Careers</a>
              <a href="#" className="footer-link">Press</a>
            </div>
            <div className="col-md-4 mb-4">
              <h6 className="footer-heading">Newsletter</h6>
              <p className="text-muted small">Subscribe to receive updates and exclusive offers.</p>
              <div className="input-group">
                <input type="email" className="form-control" placeholder="Email address" />
                <button className="btn btn-noir" type="button">Subscribe</button>
              </div>
            </div>
          </div>
          <div className="footer-bottom text-center">
            <p className="footer-bottom-text">© 2026 NOIR. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* TOAST */}
      {toastMsg && <div className="noir-toast show">{toastMsg}</div>}

      {/* LOGIN MODAL */}
      <div
        className="modal fade"
        id="loginModal"
        tabIndex="-1"
        aria-labelledby="loginModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header border-0 pb-0">
              <h5 className="modal-title" id="loginModalLabel">Sign In</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <form onSubmit={handleSignIn}>
                <div className="mb-3">
                  <label htmlFor="loginEmail" className="form-label noir-label">Email address</label>
                  <input 
                    type="email" 
                    className="form-control noir-input" 
                    id="loginEmail" 
                    name="email" 
                    placeholder="Enter your email" 
                    required 
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="loginPassword" className="form-label noir-label">Password</label>
                  <input 
                    type="password" 
                    className="form-control noir-input" 
                    id="loginPassword" 
                    name="password" 
                    placeholder="Enter your password" 
                    required 
                  />
                </div>
                <button type="submit" className="btn btn-noir w-100">Sign In</button>
              </form>
              <p className="text-center mt-3 small">
                Don't have an account?{' '}
                <button 
                  className="toggle-link" 
                  data-bs-toggle="modal" 
                  data-bs-target="#signupModal"
                  data-bs-dismiss="modal"
                >
                  Sign Up
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* SIGN UP MODAL */}
      <div
        className="modal fade"
        id="signupModal"
        tabIndex="-1"
        aria-labelledby="signupModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header border-0 pb-0">
              <h5 className="modal-title" id="signupModalLabel">Create Account</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <form onSubmit={handleSignUp}>
                <div className="mb-3">
                  <label htmlFor="signupName" className="form-label noir-label">Full Name</label>
                  <input 
                    type="text" 
                    className="form-control noir-input" 
                    id="signupName" 
                    name="name" 
                    placeholder="Enter your name" 
                    required 
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="signupEmail" className="form-label noir-label">Email address</label>
                  <input 
                    type="email" 
                    className="form-control noir-input" 
                    id="signupEmail" 
                    name="email" 
                    placeholder="Enter your email" 
                    required 
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="signupPassword" className="form-label noir-label">Password</label>
                  <input 
                    type="password" 
                    className="form-control noir-input" 
                    id="signupPassword" 
                    name="password" 
                    placeholder="Create a password" 
                    required 
                  />
                </div>
                <button type="submit" className="btn btn-noir w-100">Create Account</button>
              </form>
              <p className="text-center mt-3 small">
                Already have an account?{' '}
                <button 
                  className="toggle-link" 
                  data-bs-toggle="modal" 
                  data-bs-target="#loginModal"
                  data-bs-dismiss="modal"
                >
                  Sign In
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}