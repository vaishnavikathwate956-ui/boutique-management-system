
import { useEffect, useState } from "react";
import {
  Scissors,
  LayoutDashboard,
  Ruler,
  Palette,
  ShoppingBag,
  CreditCard,
  UserRound,
  LogOut,
  CalendarDays,
  PackageCheck,
  Clock3,
  CheckCircle2,
  ArrowRight
} from "lucide-react";

import { Link, useLocation } from "react-router-dom";
import "./Orders.css";

function Orders() {
  const location = useLocation();

  const [activeFilter, setActiveFilter] = useState("All");
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navLinks = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Services", path: "/services", icon: Scissors },
    { name: "Measurements", path: "/measurements", icon: Ruler },
    { name: "Design", path: "/design-preferences", icon: Palette },
    { name: "My Orders", path: "/orders", icon: ShoppingBag },
    { name: "Invoices", path: "/payments", icon: CreditCard },
    { name: "My Profile", path: "/profile", icon: UserRound }
  ];

  useEffect(() => {
    const customerId = localStorage.getItem("customerId");

    if (!customerId) {
      setError("Please log in to view your orders.");
      setLoading(false);
      return;
    }

    fetch(`https://boutique-management-system-production-15d8f0bd.up.railway.app/api/orders/${customerId}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to load your orders.");
        }
        return response.json();
      })
      .then((data) => {
        setOrders(data);
      })
      .catch((err) => {
        console.error("Orders API Error:", err);
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const filters = ["All", "Pending", "In Progress", "Completed"];

  const filteredOrders =
    activeFilter === "All"
      ? orders
      : orders.filter((order) => order.status === activeFilter);

  const getStatusIcon = (status) => {
    if (status === "Completed") return <CheckCircle2 size={15} />;
    if (status === "In Progress") return <Clock3 size={15} />;
    return <PackageCheck size={15} />;
  };

  const formatDate = (dateValue) => {
    if (!dateValue) return "Not specified";

    const datePart = dateValue.split("T")[0];
    const [year, month, day] = datePart.split("-");

    return new Date(
      Number(year),
      Number(month) - 1,
      Number(day)
    ).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  const pendingCount = orders.filter(
    (order) => order.status === "Pending"
  ).length;

  const progressCount = orders.filter(
    (order) => order.status === "In Progress"
  ).length;

  const completedCount = orders.filter(
    (order) => order.status === "Completed"
  ).length;

  return (
    <div className="orders-page">

      {/* Navbar */}
      <nav className="orders-navbar">
        <Link to="/dashboard" className="orders-logo">
          <Scissors size={25} />
          <span>STITCH <small>& STYLE</small></span>
        </Link>

        <div className="orders-nav-links">
          {navLinks.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={
                  location.pathname === item.path
                    ? "orders-active-link"
                    : ""
                }
              >
                <Icon size={15} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </div>

        <Link to="/login" className="orders-logout-btn">
          <LogOut size={16} />
          Logout
        </Link>
      </nav>

      {/* Page Heading */}
      <section className="orders-hero">
        <div>
          <p className="orders-eyebrow">YOUR BOUTIQUE JOURNEY</p>
          <h1>My Orders</h1>
          <p>
            Keep track of your stitching orders and their progress.
          </p>
        </div>

        <div className="orders-hero-icon">
          <ShoppingBag size={42} />
        </div>
      </section>

      {/* Order Summary */}
      <section className="orders-summary">

        <div className="orders-summary-card">
          <div className="orders-summary-icon burgundy-icon">
            <ShoppingBag size={21} />
          </div>
          <div>
            <span>Total Orders</span>
            <h2>{orders.length}</h2>
          </div>
        </div>

        <div className="orders-summary-card">
          <div className="orders-summary-icon orange-icon">
            <Clock3 size={21} />
          </div>
          <div>
            <span>In Progress</span>
            <h2>{progressCount}</h2>
          </div>
        </div>

        <div className="orders-summary-card">
          <div className="orders-summary-icon green-icon">
            <CheckCircle2 size={21} />
          </div>
          <div>
            <span>Completed</span>
            <h2>{completedCount}</h2>
          </div>
        </div>

      </section>

      {/* Orders List */}
      <section className="orders-content">

        <div className="orders-heading-row">
          <div>
            <p className="orders-eyebrow">ORDER HISTORY</p>
            <h2>Your Stitching Orders</h2>
          </div>

          <Link to="/services" className="orders-browse-btn">
            Browse Services <ArrowRight size={16} />
          </Link>
        </div>

        {/* Filters */}
        <div className="orders-filters">
          {filters.map((filter) => (
            <button
              key={filter}
              className={activeFilter === filter ? "active-filter" : ""}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Order Cards */}
        <div className="orders-list">

          {loading ? (
            <div className="orders-empty">
              <p>Loading your orders...</p>
            </div>
          ) : error ? (
            <div className="orders-empty">
              <p>{error}</p>
            </div>
          ) : filteredOrders.length > 0 ? (

            filteredOrders.map((order) => (
              <article className="order-card" key={order.id}>

                <div className="order-card-top">

                  <div className="order-service-icon">
                    <Scissors size={23} />
                  </div>

                  <div className="order-title">
                    <h3>{order.serviceName}</h3>

                    <p>
                      {order.specialInstructions ||
                        order.serviceDescription ||
                        "Custom stitching order"}
                    </p>

                    <span className="order-id">
                      Order ID: STS-{String(order.id).padStart(4, "0")}
                    </span>
                  </div>

                  <div
                    className={`order-status ${order.status
                      .toLowerCase()
                      .replace(" ", "-")}`}
                  >
                    {getStatusIcon(order.status)}
                    {order.status}
                  </div>

                </div>

                <div className="order-card-details">

                  <div>
                    <CalendarDays size={17} />
                    <span>
                      <small>Order Date</small>
                      <strong>{formatDate(order.orderDate)}</strong>
                    </span>
                  </div>

                  <div>
                    <PackageCheck size={17} />
                    <span>
                      <small>Preferred Delivery</small>
                      <strong>
                        {formatDate(order.preferredDeliveryDate)}
                      </strong>
                    </span>
                  </div>

                  <div>
                    <ShoppingBag size={17} />
                    <span>
                      <small>Service ID</small>
                      <strong>{order.serviceId}</strong>
                    </span>
                  </div>

                </div>

              </article>
            ))

          ) : (
            <div className="orders-empty">
              <ShoppingBag size={35} />
              <h3>
                {activeFilter === "All"
                  ? "No orders yet"
                  : `No ${activeFilter.toLowerCase()} orders`}
              </h3>
              <p>
                Your orders in this category will appear here.
              </p>
            </div>
          )}

        </div>
      </section>

      {/* Footer */}
      <footer className="orders-footer">
        <p>© 2026 STITCH & STYLE. Crafted with care.</p>
        <p>Made for your perfect fit.</p>
      </footer>

    </div>
  );
}

export default Orders;
