import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    city: "Hyderabad",
    phone: "",
  });

  const { register } = useAuth();
  const navigate = useNavigate();

  function update(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    await register(form);

    navigate("/dashboard");
  }

  return (
    <main className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow-sm">
            <div className="card-body p-4">
              <h2 className="fw-bold">Create Account</h2>

              <form onSubmit={handleSubmit}>
                <input
                  className="form-control mb-3"
                  name="name"
                  onChange={update}
                  placeholder="Full Name"
                  required
                />

                <input
                  className="form-control mb-3"
                  name="email"
                  onChange={update}
                  placeholder="Email"
                  required
                />

                <input
                  className="form-control mb-3"
                  name="password"
                  type="password"
                  onChange={update}
                  placeholder="Password"
                  required
                />

                <input
                  className="form-control mb-3"
                  name="city"
                  value={form.city}
                  onChange={update}
                  placeholder="City"
                />

                <input
                  className="form-control mb-3"
                  name="phone"
                  onChange={update}
                  placeholder="Phone"
                />

                <button className="btn btn-success w-100">
                  Register
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}