import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../utils/api";

export default function Swaps() {
  const [swaps, setSwaps] = useState([]);

  async function load() {
    const { data } = await api.get("/swaps");
    setSwaps(data);
  }

  useEffect(() => {
    load();
  }, []);

  async function updateStatus(id, status) {
    await api.patch(`/swaps/${id}/status`, { status });
    load();
  }

  return (
    <main className="container py-5 swaps-page">
      <h1 className="fw-bold mb-4">Swap Requests</h1>

      {swaps.map((swap) => (
        <div className="card shadow-sm mb-3" key={swap._id}>
          <div className="card-body">
            <h5>
              {swap.offeredItem?.title} ⇄ {swap.requestedItem?.title}
            </h5>

            <p className="text-muted">
              From {swap.fromUser?.name} to {swap.toUser?.name}
            </p>

            <p>
              <strong>Status:</strong> {swap.status} |{" "}
              <strong>Mode:</strong> {swap.exchangeMode}
            </p>

            <p>{swap.message}</p>

            <button
              className="btn btn-success btn-sm me-2"
              onClick={() => updateStatus(swap._id, "Accepted")}
            >
              Accept
            </button>

            <button
              className="btn btn-danger btn-sm me-2"
              onClick={() => updateStatus(swap._id, "Rejected")}
            >
              Reject
            </button>

            <button
              className="btn btn-primary btn-sm me-2"
              onClick={() => updateStatus(swap._id, "Completed")}
            >
              Complete
            </button>

            <Link className="btn btn-dark btn-sm" to={`/chat/${swap._id}`}>
              Open Chat
            </Link>
          </div>
        </div>
      ))}
    </main>
  );
}