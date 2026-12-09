
import {
  Scissors,
  Ruler,
  Users,
  IndianRupee,
  ClipboardCheck,
  ShoppingBag,
  Clock,
  CheckCircle,
  ArrowRight,
  Sparkles,
  LogOut
} from "lucide-react";

import { Link } from "react-router-dom";
import "./AdminDashboard.css";

function AdminDashboard() {

  const managementOptions = [
    {
      title: "Stitching Services & Orders",
      description: "Add and manage stitching services and customer orders.",
      icon: Scissors,
      path: "/admin/services-orders"
    },
    {
      title: "Customer Measurements",
      description: "View and update customer measurement records.",
      icon: Ruler,
      path: "/admin/measurements"
    },
    {
      title: "Assign Tailors",
      description: "Assign available tailors to customer orders.",
      icon: Users,
      path: "/admin/assign-tailors"
    },
    {
      title: "Set Pricing",
      description: "Set and update prices for stitching services.",
      icon: IndianRupee,
      path: "/admin/pricing"
    },
    {
      title: "Order Progress & Payments",
      description: "Track order progress and update payment status.",
      icon: ClipboardCheck,
      path: "/admin/order-progress"
    }
  ];

  const orderStats = [
    {
      title: "Total Orders",
      count: "08",
      icon: ShoppingBag,
      color: "admin-stat-burgundy"
    },
    {
      title: "Pending Orders",
      count: "03",
      icon: Clock,
      color: "admin-stat-rose"
    },
    {
      title: "Completed Orders",
      count: "05",
      icon: CheckCircle,
      color: "admin-stat-green"
    }
  ];

  const recentOrders = [
    {
      id: "#SS001",
      customer: "Customer 1",
      item: "Designer Blouse",
      tailor: "Tailor 1",
      status: "In Progress",
      payment: "Pending"
    },
    {
      id: "#SS002",
      customer: "Customer 2",
      item: "Traditional Kurti",
      tailor: "Tailor 2",
      status: "Completed",
      payment: "Paid"
    },
    {
      id: "#SS003",
      customer: "Customer 3",
      item: "Party Wear Dress",
      tailor: "Not Assigned",
      status: "Pending",
      payment: "Pending"
    }
  ];

  return (
    <div className="admin-dashboard">

      {/* Navbar */}
      <nav className="admin-navbar">

        <Link to="/" className="admin-logo">
          <Scissors size={25} />
          <span>STITCH & STYLE</span>
        </Link>

        <div className="admin-nav-links">
          {managementOptions.map((item, index) => {
            const Icon = item.icon;

            return (
              <Link key={index} to={item.path}>
                <Icon size={15} />
                {item.title}
              </Link>
            );
          })}
        </div>

        <Link to="/admin/login" className="admin-logout-btn">
          Logout <LogOut size={15} />
        </Link>

      </nav>

      {/* Welcome Section */}
      <section className="admin-welcome">

        <div className="admin-welcome-content">

          <p className="admin-eyebrow">
            <Sparkles size={15} />
            BOUTIQUE MANAGEMENT SYSTEM
          </p>

          <h1>
            Welcome, Admin!
            <br />
            <span>Manage Your Boutique With Ease.</span>
          </h1>

          <p className="admin-description">
            Manage stitching services, customer measurements,
            tailor assignments, service pricing, order progress
            and payments from one place.
          </p>

          <a href="#admin-management" className="admin-primary-btn">
            Explore Management <ArrowRight size={16} />
          </a>

        </div>

        <div className="admin-welcome-decoration">
          <div className="admin-decoration-circle">
            <Scissors size={65} strokeWidth={1} />
          </div>
          <span>✦</span>
          <p>Designed with Love</p>
        </div>

      </section>

      {/* Order Overview */}
      <section className="admin-overview">

        <div className="admin-section-heading">
          <div>
            <p className="admin-eyebrow">BOUTIQUE ACTIVITY</p>
            <h2>Order Overview</h2>
          </div>
        </div>

        <div className="admin-stats-grid">

          {orderStats.map((item, index) => {
            const Icon = item.icon;

            return (
              <div className="admin-stat-card" key={index}>

                <div className={`admin-stat-icon ${item.color}`}>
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

      {/* Management Options */}
      <section className="admin-management" id="admin-management">

        <div className="admin-section-heading">
          <p className="admin-eyebrow">ADMIN OPERATIONS</p>
          <h2>Manage Your Boutique</h2>
          <p>Select a section to manage your boutique operations.</p>
        </div>

        <div className="admin-management-grid">

          {managementOptions.map((item, index) => {
            const Icon = item.icon;

            return (
              <Link
                to={item.path}
                className="admin-management-card"
                key={index}
              >

                <div className="admin-management-icon">
                  <Icon size={27} />
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <span className="admin-card-link">
                  Manage Now <ArrowRight size={15} />
                </span>

              </Link>
            );
          })}

        </div>

      </section>

      {/* Recent Orders Summary */}
      <section className="admin-recent-orders">

        <div className="admin-section-heading">
          <p className="admin-eyebrow">RECENT ACTIVITY</p>
          <h2>Recent Orders</h2>
        </div>

        <div className="admin-table-wrapper">

          <table className="admin-order-table">

            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Item</th>
                <th>Tailor</th>
                <th>Order Status</th>
                <th>Payment</th>
              </tr>
            </thead>

            <tbody>

              {recentOrders.map((order, index) => (
                <tr key={index}>
                  <td>{order.id}</td>
                  <td>{order.customer}</td>
                  <td>{order.item}</td>
                  <td>{order.tailor}</td>

                  <td>
                    <span className={`admin-status ${
                      order.status === "Completed"
                        ? "admin-status-completed"
                        : order.status === "Pending"
                        ? "admin-status-pending"
                        : "admin-status-progress"
                    }`}>
                      {order.status}
                    </span>
                  </td>

                  <td>
                    <span className={`admin-status ${
                      order.payment === "Paid"
                        ? "admin-status-completed"
                        : "admin-status-pending"
                    }`}>
                      {order.payment}
                    </span>
                  </td>
                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </section>

      {/* Footer */}
      <footer className="admin-footer">
        <h3>STITCH & STYLE</h3>
        <p>Every stitch tells a story.</p>
      </footer>

    </div>
  );
}

export default AdminDashboard;
