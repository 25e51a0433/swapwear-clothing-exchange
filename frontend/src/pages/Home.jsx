import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main className="container py-5 home-page">
      <section className="hero p-5">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <span className="badge bg-success-subtle text-success px-3 py-2 mb-3">
              ♻ Sustainable Fashion Marketplace
            </span>

            <h1 className="display-3 fw-bold hero-title">
              Swap Clothes.
              <br />
              Save Money.
              <br />
              Reduce Waste.
            </h1>

            <p className="lead text-muted mt-3">
              SwapWear is a modern clothing exchange marketplace where users
              can list clothes, discover nearby items, negotiate through chat,
              and exchange fashion sustainably without online payments.
            </p>

            <div className="d-flex flex-wrap gap-3 mt-4">
              <Link to="/listings" className="btn btn-success btn-lg">
                Browse Listings
              </Link>

              <Link to="/calculator" className="btn btn-outline-dark btn-lg">
                Value Calculator
              </Link>
            </div>

            <div className="row g-3 mt-4">
              <div className="col-4">
                <Link to="/listings" className="mini-stat text-decoration-none">
                  <h3>100+</h3>
                  <p>Listings</p>
                </Link>
              </div>

              <div className="col-4">
                <Link to="/listings" className="mini-stat text-decoration-none">
                  <h3>Eco</h3>
                  <p>Fashion</p>
                </Link>
              </div>

              <div className="col-4">
                <Link to="/chat" className="mini-stat text-decoration-none">
                  <h3>24/7</h3>
                  <p>Community</p>
                </Link>
              </div>
            </div>

            <p className="fw-semibold mt-4">
              Developed by Mohammed Abdul Subur
            </p>
          </div>

          <div className="col-lg-6">
            <div className="hero-image-wrap">
              <img
                className="img-fluid hero-img"
                src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200"
                alt="fashion"
              />

              <Link to="/calculator" className="floating-card card-one">
                <strong>₹ Fair Swap</strong>
                <span>Value-based matching</span>
              </Link>

              <Link to="/listings" className="floating-card card-two">
                <strong>Nearby Users</strong>
                <span>Location matching</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="row g-4 mt-5">
        <div className="col-md-4">
          <Link to="/add-listing" className="feature-card pop-card">
            <div className="feature-icon">
              <span className="emoji">👕</span>
            </div>
            <h4>List Clothes</h4>
            <p>
              Upload clothing details including brand, size, condition, city,
              image URL, and estimated value.
            </p>
          </Link>
        </div>

        <div className="col-md-4">
          <Link to="/swaps" className="feature-card pop-card">
            <div className="feature-icon">
              <span className="emoji">🔁</span>
            </div>
            <h4>Send Swap Requests</h4>
            <p>
              Choose another user's item, offer your own clothing item, and
              request an exchange directly.
            </p>
          </Link>
        </div>

        <div className="col-md-4">
          <Link to="/chat" className="feature-card pop-card">
            <div className="feature-icon">
              <span className="emoji">💬</span>
            </div>
            <h4>Negotiate in Chat</h4>
            <p>
              Discuss item condition, pickup details, courier options, and
              confirm swap agreement.
            </p>
          </Link>
        </div>

        <div className="col-md-4">
          <Link to="/listings" className="feature-card pop-card">
            <div className="feature-icon">
              <span className="emoji">📍</span>
            </div>
            <h4>Location Matching</h4>
            <p>
              Filter clothes by city and find nearby users for fast local
              clothing exchange.
            </p>
          </Link>
        </div>

        <div className="col-md-4">
          <Link to="/calculator" className="feature-card pop-card">
            <div className="feature-icon">
              <span className="emoji">💰</span>
            </div>
            <h4>Value Calculator</h4>
            <p>
              Estimate swap value based on brand, category, and condition for
              fair exchange.
            </p>
          </Link>
        </div>

        <div className="col-md-4">
          <Link to="/dashboard" className="feature-card pop-card">
            <div className="feature-icon">
              <span className="emoji">🌱</span>
            </div>
            <h4>Eco-Friendly Impact</h4>
            <p>
              Reduce textile waste, extend clothing life cycles, and contribute
              to a greener future through sustainable fashion exchanges.
            </p>
          </Link>
        </div>
      </section>
    </main>
  );
}