import React from "react";
import { Link } from "react-router-dom";

export default function ListingCard({ item }) {
  return (
    <div className="card h-100 shadow-sm listing-card">
      <img
        src={
          item.imageUrl ||
          "https://images.unsplash.com/photo-1445205170230-053b83016050?w=900"
        }
        className="card-img-top"
        alt={item.title}
      />

      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{item.title}</h5>

        <p className="card-text text-muted mb-1">
          {item.brand} | {item.size} | {item.condition}
        </p>

        <p className="card-text text-muted mb-1">
          📍 {item.city}
        </p>

        <p className="fw-bold text-success">
          Estimated Value: ₹{item.estimatedValue}
        </p>

        <Link
          to={`/listings/${item._id}`}
          className="btn btn-outline-success mt-auto"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}