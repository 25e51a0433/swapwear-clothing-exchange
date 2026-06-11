import React, { useEffect, useState } from "react";
import api from "../utils/api";
import ListingCard from "../components/ListingCard";

export default function Listings() {
  const [items, setItems] = useState([]);
  const [filters, setFilters] = useState({
    search: "",
    city: "",
    category: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function load() {
    try {
      setLoading(true);
      setError("");

      const { data } = await api.get("/listings", {
        params: filters,
      });

      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Listings load error:", err);
      setError("Unable to load listings. Please make sure backend is running.");
      setItems([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <main className="container py-5 listings-page">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="fw-bold mb-2">Clothing Listings</h1>
          <p className="text-muted mb-0">
            Browse clothes available for sustainable swapping.
          </p>
        </div>
      </div>

      <div className="card shadow-sm mb-4">
        <div className="card-body row g-3">
          <div className="col-md-3">
            <input
              className="form-control"
              placeholder="Search clothes"
              value={filters.search}
              onChange={(e) =>
                setFilters({ ...filters, search: e.target.value })
              }
            />
          </div>

          <div className="col-md-3">
            <input
              className="form-control"
              placeholder="City"
              value={filters.city}
              onChange={(e) =>
                setFilters({ ...filters, city: e.target.value })
              }
            />
          </div>

          <div className="col-md-3">
            <input
              className="form-control"
              placeholder="Category"
              value={filters.category}
              onChange={(e) =>
                setFilters({ ...filters, category: e.target.value })
              }
            />
          </div>

          <div className="col-md-3">
            <button className="btn btn-success w-100" onClick={load}>
              Apply Filter
            </button>
          </div>
        </div>
      </div>

      {loading && (
        <div className="alert alert-info rounded-4">
          Loading listings...
        </div>
      )}

      {error && (
        <div className="alert alert-danger rounded-4">
          {error}
        </div>
      )}

      {!loading && !error && items.length === 0 && (
        <div className="card shadow-sm">
          <div className="card-body text-center py-5">
            <h4 className="fw-bold">No listings found</h4>
            <p className="text-muted mb-0">
              Add clothes first or check your backend data.
            </p>
          </div>
        </div>
      )}

      <div className="row g-4">
        {items.map((item) => (
          <div className="col-md-4" key={item._id || item.id}>
            <ListingCard item={item} />
          </div>
        ))}
      </div>
    </main>
  );
}