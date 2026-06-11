import React, { useEffect, useState } from "react";
import api from "../utils/api";

export default function Admin() {
  const [analytics, setAnalytics] = useState(null);
  const [users, setUsers] = useState([]);
  const [listings, setListings] = useState([]);
  const [swaps, setSwaps] = useState([]);
  const [activeTab, setActiveTab] = useState("users");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function loadAdminData() {
    try {
      setLoading(true);
      setError("");

      const analyticsRes = await api.get("/admin/analytics");
      const usersRes = await api.get("/admin/users");
      const listingsRes = await api.get("/admin/listings");
      const swapsRes = await api.get("/admin/swaps");

      setAnalytics(analyticsRes.data);
      setUsers(usersRes.data);
      setListings(listingsRes.data);
      setSwaps(swapsRes.data);
    } catch (err) {
      console.error("Admin data error:", err);
      setError("Unable to load admin data. Please check backend server.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAdminData();
  }, []);

  async function toggleBlockUser(user) {
    await api.patch(`/admin/users/${user._id}/block`, {
      isBlocked: !user.isBlocked,
    });
    loadAdminData();
  }

  async function toggleFlagListing(listing) {
    await api.patch(`/admin/listings/${listing._id}/flag`, {
      flagged: !listing.flagged,
    });
    loadAdminData();
  }

  return (
    <main className="container py-5 admin-page">
      <div className="admin-hero mb-4">
        <div>
          <span className="admin-badge">Admin Control Center</span>
          <h1 className="fw-bold mt-3 mb-2">SwapWear Management Panel</h1>
          <p className="mb-0">
            Monitor users, clothing listings, swap requests, and platform
            activity from one dashboard.
          </p>
          <p className="mt-2 mb-0">
            Project Owner / Publisher:
            <strong> Mohammed Abdul Subur</strong>
          </p>
        </div>

        <button className="btn btn-light admin-refresh" onClick={loadAdminData}>
          Refresh Data
        </button>
      </div>

      {loading && (
        <div className="alert alert-info rounded-4">Loading admin data...</div>
      )}

      {error && <div className="alert alert-danger rounded-4">{error}</div>}

      {analytics && (
        <div className="row g-3 mb-4">
          {Object.entries(analytics).map(([key, value]) => (
            <div className="col-md-3" key={key}>
              <div className="card admin-stat shadow-sm">
                <div className="card-body">
                  <p className="text-muted mb-1 text-capitalize">
                    {key.replace(/([A-Z])/g, " $1")}
                  </p>
                  <h4>{String(value)}</h4>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="admin-tabs mb-4">
        <button
          className={activeTab === "users" ? "active" : ""}
          onClick={() => setActiveTab("users")}
        >
          Users
        </button>

        <button
          className={activeTab === "listings" ? "active" : ""}
          onClick={() => setActiveTab("listings")}
        >
          Listings
        </button>

        <button
          className={activeTab === "swaps" ? "active" : ""}
          onClick={() => setActiveTab("swaps")}
        >
          Swaps
        </button>
      </div>

      {activeTab === "users" && (
        <div className="card admin-card">
          <div className="card-body">
            <h4 className="mb-3">User Management</h4>

            {users.length === 0 ? (
              <p className="text-muted">No users found.</p>
            ) : (
              <div className="table-responsive">
                <table className="table align-middle">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>City</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {users.map((u) => (
                      <tr key={u._id}>
                        <td>{u.name}</td>
                        <td>{u.email}</td>
                        <td>{u.city || "N/A"}</td>
                        <td>
                          <span
                            className={
                              u.isBlocked
                                ? "badge bg-danger"
                                : "badge bg-success"
                            }
                          >
                            {u.isBlocked ? "Blocked" : "Active"}
                          </span>
                        </td>
                        <td>
                          <button
                            className={
                              u.isBlocked
                                ? "btn btn-sm btn-success"
                                : "btn btn-sm btn-danger"
                            }
                            onClick={() => toggleBlockUser(u)}
                          >
                            {u.isBlocked ? "Unblock" : "Block"}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === "listings" && (
        <div className="card admin-card">
          <div className="card-body">
            <h4 className="mb-3">Listing Management</h4>

            {listings.length === 0 ? (
              <p className="text-muted">No listings found.</p>
            ) : (
              <div className="table-responsive">
                <table className="table align-middle">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Owner</th>
                      <th>City</th>
                      <th>Available</th>
                      <th>Flag Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {listings.map((l) => (
                      <tr key={l._id}>
                        <td>{l.title}</td>
                        <td>{l.owner?.name || "N/A"}</td>
                        <td>{l.city || "N/A"}</td>
                        <td>{l.available ? "Yes" : "No"}</td>
                        <td>
                          <span
                            className={
                              l.flagged
                                ? "badge bg-warning"
                                : "badge bg-success"
                            }
                          >
                            {l.flagged ? "Flagged" : "Clean"}
                          </span>
                        </td>
                        <td>
                          <button
                            className={
                              l.flagged
                                ? "btn btn-sm btn-success"
                                : "btn btn-sm btn-warning"
                            }
                            onClick={() => toggleFlagListing(l)}
                          >
                            {l.flagged ? "Unflag" : "Flag"}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === "swaps" && (
        <div className="card admin-card">
          <div className="card-body">
            <h4 className="mb-3">Swap Management</h4>

            {swaps.length === 0 ? (
              <p className="text-muted">No swap requests found.</p>
            ) : (
              <div className="table-responsive">
                <table className="table align-middle">
                  <thead>
                    <tr>
                      <th>From</th>
                      <th>To</th>
                      <th>Status</th>
                      <th>Exchange Mode</th>
                      <th>Requested Item</th>
                      <th>Offered Item</th>
                    </tr>
                  </thead>

                  <tbody>
                    {swaps.map((s) => (
                      <tr key={s._id}>
                        <td>{s.fromUser?.name || "N/A"}</td>
                        <td>{s.toUser?.name || "N/A"}</td>
                        <td>
                          <span className="badge bg-info">{s.status}</span>
                        </td>
                        <td>{s.exchangeMode || "N/A"}</td>
                        <td>{s.requestedItem?.title || "N/A"}</td>
                        <td>{s.offeredItem?.title || "N/A"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}