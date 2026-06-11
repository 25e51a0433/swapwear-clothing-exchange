import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";

export default function AddListing() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    type: "Shirt",
    category: "Shirt",
    brand: "",
    size: "M",
    condition: "Good",
    city: "Hyderabad",
    imageUrl: "",
    description: "",
  });

  function update(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    await api.post("/listings", form);

    navigate("/dashboard");
  }

  return (
    <main className="container py-5 additem-page">
      <div className="card shadow-sm">
        <div className="card-body p-4">
          <h1 className="fw-bold">Add Clothing Listing</h1>

          <form className="row g-3" onSubmit={handleSubmit}>
            <div className="col-md-6">
              <input
                className="form-control"
                name="title"
                placeholder="Item Title"
                onChange={update}
                required
              />
            </div>

            <div className="col-md-6">
              <input
                className="form-control"
                name="brand"
                placeholder="Brand"
                onChange={update}
                required
              />
            </div>

            <div className="col-md-4">
              <input
                className="form-control"
                name="type"
                value={form.type}
                onChange={update}
              />
            </div>

            <div className="col-md-4">
              <input
                className="form-control"
                name="category"
                value={form.category}
                onChange={update}
              />
            </div>

            <div className="col-md-4">
              <input
                className="form-control"
                name="size"
                value={form.size}
                onChange={update}
              />
            </div>

            <div className="col-md-6">
              <select
                className="form-select"
                name="condition"
                value={form.condition}
                onChange={update}
              >
                <option>New</option>
                <option>Like New</option>
                <option>Good</option>
                <option>Fair</option>
              </select>
            </div>

            <div className="col-md-6">
              <input
                className="form-control"
                name="city"
                value={form.city}
                onChange={update}
              />
            </div>

            <div className="col-12">
              <input
                className="form-control"
                name="imageUrl"
                placeholder="Image URL / Cloud Storage URL"
                onChange={update}
              />
            </div>

            <div className="col-12">
              <textarea
                className="form-control"
                name="description"
                placeholder="Description"
                onChange={update}
              ></textarea>
            </div>

            <div className="col-12">
              <button className="btn btn-success">
                Add Listing
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}