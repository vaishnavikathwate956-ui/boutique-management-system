
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import {
  Scissors,
  ShoppingBag,
  Ruler,
  Users,
  IndianRupee,
  ClipboardCheck,
  LogOut,
  Search,
  UserCheck,
  UserRound
} from "lucide-react";

import "./AssignTailors.css";

const TAILORS_API = "https://boutique-management-system-production-15d8f0bd.up.railway.app/api/tailors/available";
const ORDERS_API = "https://boutique-management-system-production-15d8f0bd.up.railway.app/api/orders";

function AssignTailors() {
  const [search, setSearch] = useState("");

  const [tailors, setTailors] = useState([]);
  const [orders, setOrders] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [savingOrderId, setSavingOrderId] = useState(null);

  // Fetch available tailors and customer orders
  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      const [tailorsResponse, ordersResponse] = await Promise.all([
        fetch(TAILORS_API),
        fetch(ORDERS_API)
      ]);

      if (!tailorsResponse.ok) {
        throw new Error("Unable to fetch available tailors.");
      }

      if (!ordersResponse.ok) {
        throw new Error("Unable to fetch customer orders.");
      }

      const tailorsData = await tailorsResponse.json();
      const ordersData = await ordersResponse.json();

      setTailors(tailorsData);
      setOrders(ordersData);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Format order date
  const formatDate = (dateValue) => {
    if (!dateValue) return "-";

    return new Date(dateValue).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  // Search orders
  const filteredOrders = orders.filter((order) =>
    `${order.id} ${order.customer || ""} ${order.service || ""} ${order.tailorName || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // Assign tailor to an order
  const handleAssign = async (orderId, tailorId) => {
    if (!tailorId) return;

    try {
      setSavingOrderId(orderId);
      setError("");
      setMessage("");

      const response = await fetch(
        `${ORDERS_API}/${orderId}/assign-tailor`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            tailorId: Number(tailorId)
          })
        }
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);

        throw new Error(
          errorData?.message || "Unable to assign tailor to this order."
        );
      }

      const selectedTailor = tailors.find(
        (tailor) => tailor.id === Number(tailorId)
      );

      setOrders((previous) =>
        previous.map((order) =>
          order.id === orderId
            ? {
                ...order,
                tailorId: Number(tailorId),
                tailorName: selectedTailor?.name || ""
              }
            : order
        )
      );

      setMessage("Tailor assigned successfully!");

    } catch (err) {
      setError(err.message);
    } finally {
      setSavingOrderId(null);
    }
  };

  const assignedCount = orders.filter(
    (order) => order.tailorId != null
  ).length;

  const pendingCount = orders.length - assignedCount;

  return (
    <div className="assign-page">

      {/* Navbar */}
      <nav className="assign-navbar">
        <Link to="/" className="assign-logo">
          <Scissors size={25} />
          <span>STITCH & STYLE</span>
        </Link>

        <div className="assign-nav-links">
          <Link to="/admin/services-orders">
            <ShoppingBag size={16} />
            Stitching Services & Orders
          </Link>

          <Link to="/admin/measurements">
            <Ruler size={16} />
            Customer Measurements
          </Link>

          <Link to="/admin/assign-tailors" className="active">
            <Users size={16} />
            Assign Tailors
          </Link>

          <Link to="/admin/pricing">
            <IndianRupee size={16} />
            Set Pricing
          </Link>

          <Link to="/admin/order-progress">
            <ClipboardCheck size={16} />
            Order Progress & Payments
          </Link>
        </div>

        <Link to="/admin/login" className="assign-logout">
          Logout <LogOut size={16} />
        </Link>
      </nav>

      {/* Banner */}
      <section className="assign-banner">
        <div>
          <p className="assign-eyebrow">ADMIN MANAGEMENT</p>
          <h1>Assign Tailors</h1>
          <p>
            Assign customer orders to the right tailor and manage work allocation.
          </p>
        </div>

        <Users size={55} className="assign-banner-icon" />
      </section>

      <main className="assign-content">

        <div className="assign-heading">
          <h2>Tailor Management</h2>
          <p>Manage your tailor team and their assigned orders.</p>
        </div>

        {/* Summary Cards */}
        <div className="assign-stats">

          <div className="assign-stat-card">
            <div className="assign-stat-icon">
              <ShoppingBag size={22} />
            </div>
            <div>
              <p>Total Orders</p>
              <h3>{orders.length}</h3>
            </div>
          </div>

          <div className="assign-stat-card">
            <div className="assign-stat-icon">
              <UserCheck size={22} />
            </div>
            <div>
              <p>Assigned Orders</p>
              <h3>{assignedCount}</h3>
            </div>
          </div>

          <div className="assign-stat-card">
            <div className="assign-stat-icon">
              <UserRound size={22} />
            </div>
            <div>
              <p>Pending Assignment</p>
              <h3>{pendingCount}</h3>
            </div>
          </div>

        </div>

        {/* Tailor List */}
        <section className="assign-section">

          <div className="assign-section-heading">
            <div>
              <h3>Available Tailors</h3>
              <p>Tailors currently available for order assignment.</p>
            </div>

            <span>{tailors.length} Tailors</span>
          </div>

          <div className="tailor-grid">

            {tailors.map((tailor) => (
              <div className="tailor-card" key={tailor.id}>
                <div className="tailor-avatar">
                  <UserRound size={25} />
                </div>

                <div>
                  <h4>{tailor.name}</h4>
                  <p>{tailor.specialization || "General Tailoring"}</p>
                  <span className="tailor-available">
                    {tailor.availability}
                  </span>
                </div>
              </div>
            ))}

            {!loading && tailors.length === 0 && (
              <p>No available tailors found.</p>
            )}

          </div>
        </section>

        {/* Order Assignment */}
        <section className="assign-section">

          <div className="assign-section-heading">
            <div>
              <h3>Order Assignment</h3>
              <p>Choose a tailor for each customer order.</p>
            </div>
          </div>

          {/* Search */}
          <div className="assign-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search order ID, customer or tailor..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          {/* Messages */}
          {message && (
            <p style={{ color: "green", marginBottom: "15px" }}>
              {message}
            </p>
          )}

          {error && (
            <p style={{ color: "red", marginBottom: "15px" }}>
              {error}
            </p>
          )}

          {/* Orders Table */}
          <div className="assign-table-wrapper">

            <table className="assign-table">

              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Stitching Service</th>
                  <th>Order Date</th>
                  <th>Assign Tailor</th>
                  <th>Assignment Status</th>
                </tr>
              </thead>

              <tbody>

                {loading ? (
                  <tr>
                    <td colSpan="6" className="assign-empty">
                      Loading orders and tailors...
                    </td>
                  </tr>

                ) : filteredOrders.length > 0 ? (

                  filteredOrders.map((order) => (
                    <tr key={order.id}>

                      <td className="assign-order-id">
                        ORD{String(order.id).padStart(3, "0")}
                      </td>

                      <td>{order.customer || "-"}</td>

                      <td>{order.service || "-"}</td>

                      <td>{formatDate(order.date)}</td>

                      <td>
                        <select
                          value={order.tailorId || ""}
                          disabled={savingOrderId === order.id}
                          onChange={(event) =>
                            handleAssign(order.id, event.target.value)
                          }
                        >
                          <option value="">Select Tailor</option>

                          {order.tailorId &&
                            !tailors.some(
                              (tailor) => tailor.id === order.tailorId
                            ) && (
                              <option value={order.tailorId}>
                                {order.tailorName || "Previously assigned tailor"}
                              </option>
                            )}

                          {tailors.map((tailor) => (
                            <option key={tailor.id} value={tailor.id}>
                              {tailor.name}
                            </option>
                          ))}
                        </select>

                        {savingOrderId === order.id && (
                          <span> Saving...</span>
                        )}
                      </td>

                      <td>
                        <span
                          className={
                            order.tailorId != null
                              ? "assignment-badge assigned"
                              : "assignment-badge pending"
                          }
                        >
                          {order.tailorId != null ? "Assigned" : "Pending"}
                        </span>
                      </td>

                    </tr>
                  ))

                ) : (

                  <tr>
                    <td colSpan="6" className="assign-empty">
                      No matching orders found.
                    </td>
                  </tr>

                )}

              </tbody>

            </table>

          </div>

        </section>

      </main>

      {/* Footer */}
      <footer className="assign-footer">
        <p>© 2026 Stitch & Style Boutique. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default AssignTailors;
