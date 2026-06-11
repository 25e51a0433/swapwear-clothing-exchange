import React, { useState } from "react";
import api from "../utils/api";

export default function Calculator() {
  const [form, setForm] = useState({
    brand: "Zara",
    category: "Jacket",
    condition: "Good",
  });

  const [value, setValue] = useState(null);

  function update(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function calculate() {
    const { data } = await api.post("/value/calculate", form);
    setValue(data.estimatedValue);
  }

  return (
    <main className="container py-5 calculator-page">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-body p-4">
              <h1 className="fw-bold">Swap Value Calculator</h1>

              <input
                className="form-control mb-3"
                name="brand"
                value={form.brand}
                onChange={update}
              />

              <input
                className="form-control mb-3"
                name="category"
                value={form.category}
                onChange={update}
              />

              <select
                className="form-select mb-3"
                name="condition"
                value={form.condition}
                onChange={update}
              >
                <option>New</option>
                <option>Like New</option>
                <option>Good</option>
                <option>Fair</option>
              </select>

              <button
                className="btn btn-success"
                onClick={calculate}
              >
                Calculate
              </button>

              {value && (
                <h3 className="mt-4 text-success">
                  Estimated Value: ₹{value}
                </h3>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}