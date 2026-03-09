import React, { useEffect, useState } from "react";
import Navbar from "./Navbar/NavBar";
import "./Home.css";
import collection1 from "./components/collection-1.jpg";
import collection2 from "./components/collection-2.jpg";
import collection3 from "./components/collection-3.jpg";

const collections = [
  { img: collection1, name: "Essentials", desc: "Timeless wardrobe foundations" },
  { img: collection2, name: "Avant-Garde", desc: "Bold statements in form" },
  { img: collection3, name: "Accessories", desc: "The finishing details" },
];


const Home = () => {
  const [newsletterMsg, setNewsletterMsg] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);

  // scroll animation observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.15 }
    );
    document.querySelectorAll(".fade-up").forEach((el) => observer.observe(el));
  }, []);

  const handleNewsletter = (e) => {
    e.preventDefault();
    setNewsletterMsg("Thank you for subscribing to NOIR.");
    setTimeout(() => setNewsletterMsg(""), 3000);
    e.target.reset();
  };

  return (
    <>
      <Navbar />

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-bg" />
        <div className="hero-content">
          <p className="hero-label">Spring / Summer 2026</p>
          <h1 className="hero-title">
            The Art of <br />
            <em>Monochrome</em>
          </h1>
          <div className="hero-divider" />
          <p className="hero-subtitle">
            Defining modern luxury through the purity of black and white. Where
            every silhouette tells a story.
          </p>
          <a href="#collections" className="btn btn-noir-white">
            Explore Collection
          </a>
        </div>
      </section>

      {/* COLLECTIONS SECTION */}
      <section className="py-5" id="collections">
        <div className="container py-5">
          <div className="text-center mb-5 fade-up">
            <p className="section-label mb-2">Curated For You</p>
            <h2 className="section-title">Our Collections</h2>
          </div>
          <div className="row g-4">
            {collections.map((item, idx) => (
              <div key={idx} className="col-md-4 fade-up">
                <div className="collection-card">
                  <img src={item.img} alt={item.name} />
                  <div className="collection-overlay">
                    <div className="d-flex align-items-end justify-content-between">
                      <div>
                        <h3 className="collection-name">{item.name}</h3>
                        <p className="collection-desc">{item.desc}</p>
                      </div>
                      <span className="collection-arrow">
                        <i className="bi bi-arrow-right"></i>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EDITORIAL SECTION */}
      <section className="editorial-section py-5" id="editorial">
        <div className="container py-5">
          <div className="row align-items-center gy-5">
            <div className="col-lg-6 fade-up">
              <p
                className="section-label mb-3"
                style={{ color: "rgba(255,255,255,0.5)" }}
              >
                Our Philosophy
              </p>
              <h2
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: "400",
                  lineHeight: "1.2",
                  marginBottom: "1.5rem",
                  fontSize: "clamp(2rem, 4vw, 3rem)",
                }}
              >
                Where Simplicity <br />
                Meets <em>Sophistication</em>
              </h2>
              <p
                style={{
                  fontSize: "0.95rem",
                  lineHeight: "1.8",
                  color: "rgba(255,255,255,0.65)",
                  marginBottom: "2rem",
                  maxWidth: "460px",
                }}
              >
                At NOIR, we believe in the power of restraint. Each piece is
                meticulously crafted to embody the intersection of minimalism
                and luxury, creating garments that transcend seasons and trends.
              </p>
              <a href="#" className="btn btn-noir-white">
                Read Our Story
              </a>
            </div>
            <div className="col-lg-6 fade-up">
              <div className="row g-4 text-center">
                {[
                  { num: "15+", label: "Years of Craft" },
                  { num: "40+", label: "Countries" },
                  { num: "200+", label: "Artisans" },
                  { num: "12", label: "Collections / Year" },
                ].map((stat, i) => (
                  <div className="col-6" key={i}>
                    <p className="stat-number">{stat.num}</p>
                    <div className="stat-divider mx-auto" />
                    <p className="stat-label mt-2">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEWSLETTER SECTION */}
      <section className="newsletter-section py-5" id="about">
        <div className="container py-5">
          <div className="row justify-content-center">
            <div className="col-lg-6 text-center fade-up">
              <p className="section-label mb-2">Stay Connected</p>
              <h2 className="section-title mb-3">Join the NOIR World</h2>
              <p
                style={{
                  fontSize: "0.9rem",
                  color: "var(--noir-gray-500)",
                  lineHeight: "1.7",
                  marginBottom: "2rem",
                }}
              >
                Be the first to discover new collections, exclusive events, and
                the stories behind our craft.
              </p>
              <form
                className="d-flex justify-content-center"
                onSubmit={handleNewsletter}
              >
                <div className="input-group" style={{ maxWidth: "440px" }}>
                  <input
                    type="email"
                    className="form-control newsletter-input"
                    placeholder="Your email address"
                    required
                    aria-label="Email address"
                  />
                  <button className="btn btn-noir" type="submit">
                    Subscribe
                  </button>
                </div>
              </form>
              {newsletterMsg && (
                <p
                  className="mt-3"
                  style={{
                    fontSize: "0.8rem",
                    color: "var(--noir-gray-500)",
                  }}
                >
                  {newsletterMsg}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="noir-footer py-5">
        <div className="container py-4">
          <div className="row gy-4 mb-5">
            <div className="col-lg-4">
              <a href="#" className="noir-brand d-block mb-3" style={{ color: "#fff" }}>
                NOIR
              </a>
              <p style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.45)" }}>
                Defining modern luxury through the purity of monochrome since
                2010.
              </p>
              <div className="d-flex gap-3 mt-3">
                <a href="#" className="footer-link fs-5">
                  <i className="bi bi-instagram"></i>
                </a>
                <a href="#" className="footer-link fs-5">
                  <i className="bi bi-twitter-x"></i>
                </a>
                <a href="#" className="footer-link fs-5">
                  <i className="bi bi-pinterest"></i>
                </a>
              </div>
            </div>

            {[
              {
                title: "Shop",
                links: ["New Arrivals", "Women", "Men", "Accessories", "Sale"],
              },
              {
                title: "Company",
                links: ["About Us", "Careers", "Press", "Sustainability"],
              },
              {
                title: "Support",
                links: ["Contact", "Shipping", "Returns", "FAQ"],
              },
              {
                title: "Legal",
                links: ["Privacy", "Terms", "Cookies"],
              },
            ].map((col, idx) => (
              <div className="col-6 col-lg-2" key={idx}>
                <h4 className="footer-heading">{col.title}</h4>
                {col.links.map((link, i) => (
                  <a href="#" className="footer-link" key={i}>
                    {link}
                  </a>
                ))}
              </div>
            ))}
          </div>

          <div className="footer-bottom d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
            <p className="footer-bottom-text mb-0">
              © 2026 NOIR. All rights reserved.
            </p>
            <p className="footer-bottom-text mb-0">Crafted with precision.</p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Home;
