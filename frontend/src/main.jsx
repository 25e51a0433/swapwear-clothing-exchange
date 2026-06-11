import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./styles.css";

import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Listings from "./pages/Listings";
import ItemDetail from "./pages/ItemDetail";
import AddListing from "./pages/AddListing";
import Dashboard from "./pages/Dashboard";
import Swaps from "./pages/Swaps";
import Chat from "./pages/Chat";
import Admin from "./pages/Admin";
import Calculator from "./pages/Calculator";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/listings" element={<Listings />} />
          <Route path="/listings/:id" element={<ItemDetail />} />

          <Route path="/add" element={<AddListing />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/swaps" element={<Swaps />} />

          <Route path="/chat" element={<Chat />} />
          <Route path="/chat/:swapId" element={<Chat />} />

          <Route path="/admin" element={<Admin />} />
          <Route path="/calculator" element={<Calculator />} />
        </Routes>

        <Footer />
      </BrowserRouter>
    </AuthProvider>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);