
import { useState, useEffect } from "react";

import {
  Scissors,
  ArrowLeft,
  LogOut,
  User,
  CalendarDays,
  Ruler,
  Image,
  ClipboardList
} from "lucide-react";

import { Link } from "react-router-dom";
import "./AssignedOrders.css";

const ORDERS_API = "https://boutique-management-system-production-15d8f0bd.up.railway.app/api/orders/tailor/1";
const ORDER_UPDATE_API = "https://boutique-management-system-production-15d8f0bd.up.railway.app/api/orders";

function AssignedOrders() {

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [savingId, setSavingId] = useState(null);

  // Fetch real orders assigned to the tailor
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(ORDERS_API);

        if (!response.ok) {
          throw new Error("Unable to load assigned orders.");
        }

        const data = await response.json();
        setOrders(data);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const formatOrderId = (id) => {
    return `ORD${String(id).padStart(3, "0")}`;
  };

  const updateProgress = async (orderId, newStatus) => {
    try {
      setSavingId(orderId);
      setError("");

      const response = await fetch(
        `${ORDER_UPDATE_API}/${orderId}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            status: newStatus
          })
        }
      );

      if (!response.ok) {
        throw new Error("Unable to update stitching progress.");
      }

      setOrders((currentOrders) =>
        currentOrders.map((order) =>
          order.id === orderId
            ? { ...order, status: newStatus }
            : order
        )
      );

    } catch (err) {
      setError(err.message);
    } finally {
      setSavingId(null);
    }
  };

  const formatDate = (dateValue) => {
    if (!dateValue) {
      return "Not available";
    }

    return new Date(dateValue).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  // Show actual measurement value from backend
  const getMeasurement = (value) => {
    return value !== null && value !== undefined && value !== ""
      ? value
      : "Not available";
  };

  return (
    <div className="assigned-page">

      {/* Navbar */}
      <nav className="assigned-navbar">

        <Link to="/tailor/dashboard" className="assigned-logo">
          <Scissors size={25} />
          <span>STITCH & STYLE</span>
        </Link>

        <div className="assigned-nav-links">

          <Link to="/tailor/dashboard">
            Dashboard
          </Link>

          <Link
            to="/tailor/assigned-orders"
            className="active"
          >
            My Assigned Orders
          </Link>

          <Link to="/tailor/login" className="assigned-logout">
            <LogOut size={17} />
            Logout
          </Link>

        </div>

      </nav>

      <main className="assigned-container">

        {/* Page Heading */}
        <div className="assigned-heading">

          <Link
            to="/tailor/dashboard"
            className="assigned-back-link"
          >
            <ArrowLeft size={18} />
            Back to Dashboard
          </Link>

          <p className="assigned-subtitle">
            TAILOR PANEL
          </p>

          <h1>My Assigned Orders</h1>

          <p>
            View customer details, measurements and design references.
            Update your stitching progress here.
          </p>

        </div>

        {/* Order Cards */}
        <div className="assigned-order-list">

          {loading && (
            <p style={{ padding: "20px" }}>
              Loading your assigned orders...
            </p>
          )}

          {!loading && error && (
            <p style={{ padding: "20px", color: "red" }}>
              {error}
            </p>
          )}

          {!loading && !error && orders.length === 0 && (
            <p style={{ padding: "20px" }}>
              No orders have been assigned to you yet.
            </p>
          )}

          {!loading && orders.map((order) => (

            <section
              className="assigned-order-card"
              key={order.id}
            >

              {/* Order Header */}
              <div className="assigned-order-header">

                <div>
                  <span className="assigned-order-id">
                    {formatOrderId(order.id)}
                  </span>

                  <h2>{order.service || "Stitching Service"}</h2>
                </div>

                <span
                  className={`assigned-status ${
                    (order.status || "")
                      .toLowerCase()
                      .replace(" ", "-")
                  }`}
                >
                  {order.status}
                </span>

              </div>

              {/* Customer Details */}
              <div className="assigned-details-grid">

                <div className="assigned-detail">
                  <User size={19} />

                  <div>
                    <small>Customer Name</small>
                    <strong>
                      {order.customer || "Not available"}
                    </strong>
                  </div>
                </div>

                <div className="assigned-detail">
                  <ClipboardList size={19} />

                  <div>
                    <small>Contact Number</small>
                    <strong>
                      {order.customerPhone || "Not available"}
                    </strong>
                  </div>
                </div>

                <div className="assigned-detail">
                  <CalendarDays size={19} />

                  <div>
                    <small>Delivery Deadline</small>
                    <strong>
                      {formatDate(order.preferredDeliveryDate)}
                    </strong>
                  </div>
                </div>

              </div>

              {/* Measurements */}
              <div className="assigned-content-section">

                <h3>
                  <Ruler size={20} />
                  Customer Measurements
                </h3>

                <div className="assigned-measurements-grid">

                  {[
                    { label: "Bust", value: order.bust },
                    { label: "Waist", value: order.waist },
                    { label: "Hip", value: order.hip },
                    { label: "Shoulder", value: order.shoulder },
                    { label: "Armhole", value: order.armhole },
                    { label: "Sleeve Length", value: order.sleeveLength },
                    { label: "Blouse Length", value: order.blouseLength },
                    { label: "Kurti Length", value: order.kurtiLength },
                    { label: "Pant Length", value: order.pantLength },
                    { label: "Inseam", value: order.inseam }
                  ].map((measurement) => (

                    <div
                      className="assigned-measurement"
                      key={measurement.label}
                    >
                      <span>{measurement.label}</span>

                      <strong>
                        {getMeasurement(measurement.value)}
                      </strong>
                    </div>

                  ))}

                </div>

                {order.measurementNotes && (
                  <div style={{ marginTop: "15px" }}>
                    <strong>Measurement Notes:</strong>
                    <p>{order.measurementNotes}</p>
                  </div>
                )}

              </div>

              {/* Design Reference */}
              <div className="assigned-content-section">

                <h3>
                  <Image size={20} />
                  Design Reference
                </h3>

                <div className="assigned-reference">

                  <div className="assigned-reference-icon">
                    <Scissors size={30} />
                  </div>

                  <div>
                    <strong>
                      {order.service || "Stitching Service"} Reference
                    </strong>

                    <p>
                      Design reference details are not available yet.
                    </p>
                  </div>

                </div>

              </div>

              {/* Progress */}
              <div className="assigned-progress-section">

                <div>
                  <h3>Stitching Progress</h3>

                  <p>
                    {savingId === order.id
                      ? "Saving your progress..."
                      : "Update the current stitching status."}
                  </p>
                </div>

                <select
                  value={order.status || "Pending"}
                  onChange={(event) =>
                    updateProgress(order.id, event.target.value)
                  }
                  className="assigned-progress-select"
                  disabled={savingId === order.id}
                >

                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>

                </select>

              </div>

            </section>

          ))}

        </div>

      </main>

      {/* Footer */}
      <footer className="assigned-footer">
        © 2026 Boutique Studio. All rights reserved.
      </footer>

    </div>
  );
}

export default AssignedOrders;
