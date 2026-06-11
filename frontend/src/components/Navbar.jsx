import React from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm sticky-top">
      <div className="container">
        <Link className="navbar-brand brand-logo" to="/">
          <span className="brand-name">SwapWear</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navMenu">
          <div className="navbar-nav ms-auto gap-2">
            <NavLink className="nav-link" to="/listings">
              Listings
            </NavLink>

            <NavLink className="nav-link" to="/calculator">
              Value Calculator
            </NavLink>

            {user && (
              <NavLink className="nav-link" to="/add">
                Add Item
              </NavLink>
            )}

            {user && (
              <NavLink className="nav-link" to="/dashboard">
                Dashboard
              </NavLink>
            )}

            {user && (
              <NavLink className="nav-link" to="/swaps">
                Swaps
              </NavLink>
            )}

            {user?.role === "admin" && (
              <NavLink className="nav-link" to="/admin">
                Admin
              </NavLink>
            )}

            {!user ? (
              <NavLink className="btn btn-success" to="/login">
                Login
              </NavLink>
            ) : (
              <button className="btn btn-dark" onClick={logout}>
                Logout
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}