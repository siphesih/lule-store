import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function LuxuryCartPage() {
  return (
    <div className="container py-5" style={{ background: "#f8f8f8", minHeight: "100vh" }}>
      
      {/* Header */}
      <div className="text-center mb-5">
        <h1 className="fw-light" style={{ letterSpacing: "8px", textTransform: "uppercase" }}>
          Shopping Cart
        </h1>
        <p className="text-muted" style={{ letterSpacing: "2px" }}>
          3 Items in your cart
        </p>
      </div>

      <div className="row g-4">

        {/* Cart Items */}
        <div className="col-lg-8">
          <div className="card shadow">
            <div className="card-header bg-black text-white d-flex justify-content-between">
              <span>Your Selection</span>
              <i className="bi bi-bag"></i>
            </div>

            <div className="card-body">

              {/* Item */}
              <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-3">
                <div>
                  <h6>Signature Leather Handbag</h6>
                  <small className="text-muted">Black | Italian Leather</small>
                </div>

                <div className="d-flex align-items-center gap-3">
                  <button className="btn btn-outline-dark btn-sm">-</button>
                  <span>1</span>
                  <button className="btn btn-outline-dark btn-sm">+</button>
                </div>

                <strong>$2,450</strong>
              </div>

              {/* Add more items same pattern */}

            </div>
          </div>

          <button className="btn btn-outline-dark mt-4 w-100">
            <i className="bi bi-arrow-left me-2"></i>
            Continue Shopping
          </button>
        </div>

        {/* Summary */}
        <div className="col-lg-4">
          <div className="card shadow">
            <div className="card-header bg-black text-white">
              Order Summary
            </div>

            <div className="card-body">

              <div className="mb-3">
                <input className="form-control" placeholder="Promo code" />
              </div>

              <div className="d-flex justify-content-between">
                <span>Subtotal</span>
                <span>$18,840</span>
              </div>

              <div className="d-flex justify-content-between">
                <span>Tax</span>
                <span>$1,695</span>
              </div>

              <hr />

              <div className="d-flex justify-content-between fw-bold">
                <span>Total</span>
                <span>$20,535</span>
              </div>

            </div>
          </div>

          <button className="btn btn-dark mt-4 w-100">
            Checkout
          </button>
        </div>

      </div>
    </div>
  );
}