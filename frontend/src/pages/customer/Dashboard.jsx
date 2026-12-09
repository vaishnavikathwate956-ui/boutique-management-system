
import {
  Scissors,
  LayoutDashboard,
  Ruler,
  Palette,
  ShoppingBag,
  CreditCard,
  UserRound,
  Clock,
  CheckCircle,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import { Link, useLocation } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const location = useLocation();

 const navLinks = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Services", path: "/services", icon: Scissors },
    { name: "Measurements", path: "/measurements", icon: Ruler },
    { name: "Design", path: "/design-preferences", icon: Palette },
    { name: "My Orders", path: "/orders", icon: ShoppingBag },
    { name: "Invoices", path: "/payments", icon: CreditCard },
    { name: "My Profile", path: "/profile", icon: UserRound },
  ];

  const orderStats = [
    {
      title: "Total Orders",
      count: "08",
      icon: ShoppingBag,
      color: "stat-burgundy",
    },
    {
      title: "Pending Orders",
      count: "03",
      icon: Clock,
      color: "stat-rose",
    },
    {
      title: "Completed Orders",
      count: "05",
      icon: CheckCircle,
      color: "stat-green",
    },
  ];

  const recentOrders = [
    {
      id: "#SS001",
      item: "Designer Blouse",
      date: "05 Dec 2026",
      status: "In Progress",
      statusClass: "status-progress",
    },
    {
      id: "#SS002",
      item: "Traditional Kurti",
      date: "02 Dec 2026",
      status: "Completed",
      statusClass: "status-completed",
    },
    {
      id: "#SS003",
      item: "Party Wear Dress",
      date: "01 Dec 2026",
      status: "Pending",
      statusClass: "status-pending",
    },
  ];

  return (
    <div className="dashboard-website">

      {/* Top Navbar */}
      <nav className="dashboard-navbar">
        <Link to="/" className="dashboard-logo">
          <Scissors size={25} />
          <span>STITCH & STYLE</span>
        </Link>

        <div className="dashboard-nav-links">
          {navLinks.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={
                  location.pathname === item.path
                    ? "dashboard-active-link"
                    : ""
                }
              >
                <Icon size={16} />
                {item.name}
              </Link>
            );
          })}
        </div>

        <Link to="/login" className="dashboard-login-btn">
          Logout <ArrowRight size={16} />
        </Link>
      </nav>

      {/* Welcome Section */}
      <section className="dashboard-welcome">
        <div className="dashboard-welcome-content">
          <p className="dashboard-eyebrow">
            <Sparkles size={15} />
            YOUR PERSONAL BOUTIQUE SPACE
          </p>

          <h1>
            Welcome Back!
            <br />
            <span>Let's Make Your Style Special.</span>
          </h1>

          <p className="dashboard-description">
            Manage your measurements, explore beautiful designs,
            track your stitching orders and enjoy your personalised
            boutique experience.
          </p>

          <Link to="/services" className="dashboard-primary-btn">
            Explore Services <ArrowRight size={16} />
          </Link>
        </div>

        <div className="dashboard-welcome-decoration">
          <div className="dashboard-decoration-circle">
            <Scissors size={65} strokeWidth={1} />
          </div>
          <span>✦</span>
          <p>Designed with Love</p>
        </div>
      </section>

      {/* Order Overview */}
      <section className="dashboard-overview">
        <div className="dashboard-section-heading">
          <div>
            <p className="dashboard-eyebrow">YOUR ACTIVITY</p>
            <h2>Order Overview</h2>
          </div>

          <Link to="/orders" className="dashboard-view-all">
            View All Orders <ArrowRight size={15} />
          </Link>
        </div>

        <div className="dashboard-stats-grid">
          {orderStats.map((item, index) => {
            const Icon = item.icon;

            return (
              <div className="dashboard-stat-card" key={index}>
                <div className={`dashboard-stat-icon ${item.color}`}>
                  <Icon size={25} />
                </div>

                <div>
                  <p>{item.title}</p>
                  <h3>{item.count}</h3>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recent Orders */}
      <section className="dashboard-recent-orders">
        <div className="dashboard-section-heading">
          <div>
            <p className="dashboard-eyebrow">ORDER UPDATES</p>
            <h2>Recent Orders</h2>
          </div>

          <Link to="/orders" className="dashboard-view-all">
            View All <ArrowRight size={15} />
          </Link>
        </div>

        <div className="dashboard-order-table-wrapper">
          <table className="dashboard-order-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Item</th>
                <th>Order Date</th>
                <th>Status</th>
                <th>Details</th>
              </tr>
            </thead>

            <tbody>
              {recentOrders.map((order, index) => (
                <tr key={index}>
                  <td>{order.id}</td>
                  <td>{order.item}</td>
                  <td>{order.date}</td>
                  <td>
                    <span
                      className={`dashboard-order-status ${order.statusClass}`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td>
                    <Link to="/orders" className="dashboard-order-link">
                      View <ArrowRight size={14} />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Footer */}
      <footer className="dashboard-footer">
        <h3>STITCH & STYLE</h3>
        <p>Every stitch tells a story.</p>
      </footer>

    </div>
  );
}

export default Dashboard;
