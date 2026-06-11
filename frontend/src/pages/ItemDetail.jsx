import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../utils/api";

export default function ItemDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [myItems, setMyItems] = useState([]);
  const [offeredItem, setOfferedItem] = useState("");
  const [message, setMessage] = useState("");
  const [exchangeMode, setExchangeMode] = useState("Local Meetup");

  useEffect(() => {
    api.get("/listings/" + id).then((res) => setItem(res.data));
    api.get("/listings/mine").then((res) => setMyItems(res.data)).catch(() => setMyItems([]));
  }, [id]);

  async function sendSwap() {
    if (!offeredItem) return alert("Select an item to offer.");
    await api.post("/swaps", { requestedItem: id, offeredItem, message, exchangeMode });
    alert("Swap request sent successfully!");
  }

  if (!item) return <div className="container py-5">Loading...</div>;

  return (
    <main className="container py-5">
      <div className="row g-4">
        <div className="col-md-6">
          <img src={item.imageUrl} className="img-fluid rounded-4 shadow" alt={item.title} />
        </div>

        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-body p-4">
              <h1 className="fw-bold">{item.title}</h1>
              <p className="text-muted">{item.description}</p>
              <p><strong>Brand:</strong> {item.brand}</p>
              <p><strong>Size:</strong> {item.size}</p>
              <p><strong>Condition:</strong> {item.condition}</p>
              <p><strong>Location:</strong> {item.city}</p>
              <p><strong>Estimated Swap Value:</strong> ₹{item.estimatedValue}</p>
              <p><strong>Status:</strong> {item.available ? "Available" : "Unavailable"}</p>

              <hr />

              <h4>Send Swap Request</h4>

              <select className="form-select mb-3" onChange={(e) => setOfferedItem(e.target.value)}>
                <option value="">Select your offered item</option>
                {myItems.map((x) => (
                  <option key={x._id} value={x._id}>
                    {x.title} - ₹{x.estimatedValue}
                  </option>
                ))}
              </select>

              <select className="form-select mb-3" value={exchangeMode} onChange={(e) => setExchangeMode(e.target.value)}>
                <option>Local Meetup</option>
                <option>Courier</option>
              </select>

              <textarea
                className="form-control mb-3"
                placeholder="Negotiation message"
                onChange={(e) => setMessage(e.target.value)}
              ></textarea>

              <button className="btn btn-success" onClick={sendSwap}>
                Send Request
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}