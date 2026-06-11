import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";
import ListingCard from "../components/ListingCard";

export default function Dashboard() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);

  useEffect(() => {
    api
      .get("/listings/mine")
      .then((res) => setItems(res.data))
      .catch(() => {});
  }, []);

  return (
    <main className="container py-5 dashboard-page">
      <h1 className="fw-bold">User Dashboard</h1>

      <p className="text-muted">
        Welcome {user?.name}. Manage your listings and swaps.
      </p>

      <h3 className="mt-4">My Clothing Listings</h3>

      <div className="row g-4 mt-2">
        {items.map((item) => (
          <div className="col-md-4" key={item._id}>
            <ListingCard item={item} />
          </div>
        ))}
      </div>
    </main>
  );
}