
import { useState, useEffect } from "react";

import {
  Scissors,
  ShoppingBag,
  Clock,
  CheckCircle,
  ArrowRight,
  Sparkles,
  LogOut,
  ClipboardList
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";
import "./TailorDashboard.css";

function TailorDashboard() {
  const [assignedOrders, setAssignedOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const tailorName = localStorage.getItem("tailorName") || "Tailor";

  useEffect(() => {
    const fetchAssignedOrders = async () => {
      try {
        setLoading(true);
        setError("");

        const tailorId = localStorage.getItem("tailorId");

        if (!tailorId) {
          throw new Error("Please log in again. Tailor account not found.");
        }

        const response = await fetch(
          `https://boutique-management-system-production-15d8f0bd.up.railway.app/api/orders/tailor/${tailorId}`
        );

        if (!response.ok) {
          throw new Error("Unable to fetch your assigned orders.");
        }

        const data = await response.json();

        setAssignedOrders(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAssignedOrders();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("tailorId");
    localStorage.removeItem("tailorName");
    localStorage.removeItem("tailorEmail");

    navigate("/tailor/login");
  };

  // Order statistics
  const completed = assignedOrders.filter(
    (order) => order.status === "Completed"
  ).length;

  const pending = assignedOrders.filter(
    (order) => order.status === "Pending"
  ).length;

  const inProgress = assignedOrders.filter(
    (order) => order.status === "In Progress"
  ).length;

  // Format order ID
  const formatOrderId = (id) => {
    return `ORD${String(id).padStart(3, "0")}`;
  };

  // Format delivery date
  const formatDate = (dateValue) => {
    if (!dateValue) return "-";

    return new Date(`${dateValue}T00:00:00`).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric"
      }
    );
  };

  // Status styling
  const getStatusClass = (status) => {
    if (status === "Completed") {
      return "tailor-status-completed";
    }

    if (status === "Pending" || status === "Cancelled") {
      return "tailor-status-pending";
    }

    return "tailor-status-progress";
  };

  return (
    <div className="tailor-dashboard">

      {/* Navbar */}
      <nav className="tailor-navbar">

        <Link to="/tailor/dashboard" className="tailor-logo">
          <Scissors size={25} />
          <span>STITCH & STYLE</span>
        </Link>

        <div className="tailor-nav-links">

          <Link to="/tailor/dashboard" className="active">
            Dashboard
          </Link>

          <Link to="/tailor/assigned-orders">
            My Assigned Orders
          </Link>

          <Link
            to="/tailor/login"
            className="tailor-logout-btn"
            onClick={handleLogout}
          >
            <LogOut size={16} />
            Logout
          </Link>

        </div>

      </nav>

      <main className="tailor-main">

        {/* Welcome Section */}
        <section className="tailor-welcome">

          <div className="tailor-welcome-content">

            <span className="tailor-eyebrow">
              TAILOR PANEL
            </span>

            <h1>
              Welcome back, <span>{tailorName}!</span>
            </h1>

            <p>
              Manage your assigned stitching orders, check customer
              requirements and keep your work updated.
            </p>

            <Link
              to="/tailor/assigned-orders"
              className="tailor-primary-btn"
            >
              View Assigned Orders
              <ArrowRight size={18} />
            </Link>

          </div>

          <div className="tailor-welcome-decoration">

            <div className="tailor-decoration-circle">
              <Scissors size={68} />
            </div>

            <span className="tailor-decoration-star">✦</span>

            <p>BOUTIQUE STUDIO</p>

          </div>

        </section>

        {/* Order Overview */}
        <section className="tailor-overview">

          <div className="tailor-section-heading">

            <div>
              <span className="tailor-eyebrow">
                YOUR WORK
              </span>

              <h2>Order Overview</h2>

              <p>Keep track of your stitching work.</p>
            </div>

          </div>

          <div className="tailor-stats-grid">

            <div className="tailor-stat-card">
              <div className="tailor-stat-icon tailor-stat-burgundy">
                <ShoppingBag size={23} />
              </div>

              <div>
                <h3>{loading ? "..." : assignedOrders.length}</h3>
                <p>Total Assigned Orders</p>
              </div>
            </div>

            <div className="tailor-stat-card">
              <div className="tailor-stat-icon tailor-stat-rose">
                <Clock size={23} />
              </div>

              <div>
                <h3>{loading ? "..." : inProgress}</h3>
                <p>In Progress</p>
              </div>
            </div>

            <div className="tailor-stat-card">
              <div className="tailor-stat-icon tailor-stat-orange">
                <ClipboardList size={23} />
              </div>

              <div>
                <h3>{loading ? "..." : pending}</h3>
                <p>Pending Orders</p>
              </div>
            </div>

            <div className="tailor-stat-card">
              <div className="tailor-stat-icon tailor-stat-green">
                <CheckCircle size={23} />
              </div>

              <div>
                <h3>{loading ? "..." : completed}</h3>
                <p>Completed Orders</p>
              </div>
            </div>

          </div>

        </section>

        {/* Recent Orders */}
        <section className="tailor-assigned-orders">

          <div className="tailor-section-heading tailor-orders-heading">

            <div>
              <span className="tailor-eyebrow">
                LATEST UPDATES
              </span>

              <h2>Recent Assigned Orders</h2>

              <p>Here are the latest orders assigned to you.</p>
            </div>

            <Link
              to="/tailor/assigned-orders"
              className="tailor-view-all"
            >
              View All
              <ArrowRight size={17} />
            </Link>

          </div>

          {/* Loading */}
          {loading && (
            <p style={{ padding: "20px", color: "#796b65" }}>
              Loading your assigned orders...
            </p>
          )}

          {/* Error */}
          {!loading && error && (
            <p style={{ padding: "20px", color: "red" }}>
              {error}
            </p>
          )}

          {/* Orders Table */}
          {!loading && !error && (

            <div className="tailor-table-wrapper">

              <table className="tailor-order-table">

                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Design</th>
                    <th>Deadline</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>

                  {assignedOrders.length > 0 ? (

                    assignedOrders.slice(0, 5).map((order) => (

                      <tr key={order.id}>

                        <td className="tailor-order-id">
                          {formatOrderId(order.id)}
                        </td>

                        <td className="tailor-customer-name">
                          {order.customer || "-"}
                        </td>

                        <td>
                          {order.service || "-"}
                        </td>

                        <td>
                          {formatDate(order.preferredDeliveryDate)}
                        </td>

                        <td>
                          <span
                            className={`tailor-status ${getStatusClass(
                              order.status
                            )}`}
                          >
                            {order.status}
                          </span>
                        </td>

                      </tr>

                    ))

                  ) : (

                    <tr>
                      <td colSpan="5" style={{ textAlign: "center" }}>
                        No orders have been assigned to you yet.
                      </td>
                    </tr>

                  )}

                </tbody>

              </table>

            </div>

          )}

          {/* Information Note */}
          <div className="tailor-info-note">

            <div className="tailor-note-icon">
              <Sparkles size={21} />
            </div>

            <div>
              <h3>Keep Your Work Updated</h3>

              <p>
                Visit My Assigned Orders to check customer measurements,
                view design references and update stitching progress.
              </p>
            </div>

          </div>

        </section>

      </main>

      {/* Footer */}
      <footer className="tailor-footer">

        <h3>BOUTIQUE STUDIO</h3>

        <p>
          © 2026 Boutique Studio. All rights reserved.
        </p>

      </footer>

    </div>
  );
}

export default TailorDashboard;
