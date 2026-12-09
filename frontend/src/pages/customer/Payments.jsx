
import { useState, useEffect } from "react";
import {
  Scissors,
  LayoutDashboard,
  Ruler,
  Palette,
  ShoppingBag,
  CreditCard,
  UserRound,
  LogOut,
  Receipt,
  CheckCircle2,
  Clock3,
  AlertCircle,
  CalendarDays,
  Wallet,
  Eye,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import "./Payments.css";

function Payments() {
  const location = useLocation();

  const [activeFilter, setActiveFilter] = useState("All");
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch payments from backend
  useEffect(() => {
    const fetchPayments = async () => {
      const customerId = localStorage.getItem("customerId");

      if (!customerId) {
        setError("Please login to view your payments.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          `https://boutique-management-system-production-15d8f0bd.up.railway.app/api/payments/${customerId}`
        );

        if (!response.ok) {
          throw new Error("Unable to load payment history.");
        }

        const result = await response.json();

        const formattedPayments = result.map((payment) => ({
          ...payment,
          id: `PAY-${String(payment.id).padStart(4, "0")}`,
          date: payment.date
            ? new Date(payment.date + "T00:00:00").toLocaleDateString(
                "en-IN",
                {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                }
              )
            : "",
        }));

        setPayments(formattedPayments);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchPayments();
  }, []);

  const navLinks = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Services", path: "/services", icon: Scissors },
    { name: "Measurements", path: "/measurements", icon: Ruler },
    { name: "Design", path: "/design-preferences", icon: Palette },
    { name: "My Orders", path: "/orders", icon: ShoppingBag },
    { name: "Invoices", path: "/payments", icon: CreditCard },
    { name: "My Profile", path: "/profile", icon: UserRound },
  ];

  const filters = ["All", "Paid", "Pending", "Failed"];

  const filteredPayments =
    activeFilter === "All"
      ? payments
      : payments.filter((payment) => payment.status === activeFilter);

  const totalPaid = payments
    .filter((payment) => payment.status === "Paid")
    .reduce((total, payment) => total + Number(payment.amount || 0), 0);

  const totalPending = payments
    .filter((payment) => payment.status === "Pending")
    .reduce((total, payment) => total + Number(payment.amount || 0), 0);

  const getStatusIcon = (status) => {
    if (status === "Paid") return <CheckCircle2 size={15} />;
    if (status === "Pending") return <Clock3 size={15} />;
    return <AlertCircle size={15} />;
  };

  const handleViewInvoice = (payment) => {
    const invoiceWindow = window.open("", "_blank");

    if (!invoiceWindow) {
      alert("Please allow pop-ups to view your invoice.");
      return;
    }

    invoiceWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Invoice ${payment.invoice}</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            padding: 40px;
            color: #352321;
            background: #faf7f2;
          }
          .invoice {
            max-width: 650px;
            margin: auto;
            padding: 35px;
            background: white;
            border: 1px solid #e5d9cf;
          }
          h1 { color: #702f38; }
          .brand { letter-spacing: 2px; color: #a56b66; }
          .line {
            display: flex;
            justify-content: space-between;
            padding: 14px 0;
            border-bottom: 1px solid #eee5dc;
          }
          .total {
            font-size: 22px;
            font-weight: bold;
            color: #702f38;
          }
          button {
            margin-top: 25px;
            padding: 12px 20px;
            background: #702f38;
            color: white;
            border: none;
            cursor: pointer;
          }
          @media print {
            button { display: none; }
          }
        </style>
      </head>
      <body>
        <div class="invoice">
          <p class="brand">STITCH & STYLE</p>
          <h1>INVOICE</h1>
          <div class="line">
            <span>Invoice Number</span>
            <strong>${payment.invoice || "Not generated"}</strong>
          </div>
          <div class="line">
            <span>Payment ID</span>
            <strong>${payment.id}</strong>
          </div>
          <div class="line">
            <span>Service</span>
            <strong>${payment.service || "-"}</strong>
          </div>
          <div class="line">
            <span>Invoice Date</span>
            <strong>${payment.date}</strong>
          </div>
          <div class="line">
            <span>Payment Method</span>
            <strong>${payment.method || "-"}</strong>
          </div>
          <div class="line">
            <span>Payment Status</span>
            <strong>${payment.status}</strong>
          </div>
          <div class="line total">
            <span>Total Amount</span>
            <strong>₹${Number(payment.amount || 0).toLocaleString("en-IN")}</strong>
          </div>
          <p>Thank you for choosing STITCH & STYLE!</p>
          <button onclick="window.print()">Download / Print Invoice</button>
        </div>
      </body>
      </html>
    `);

    invoiceWindow.document.close();
  };

  return (
    <div className="payments-page">

      {/* Navbar */}
      <nav className="payments-navbar">
        <Link to="/dashboard" className="payments-logo">
          <Scissors size={25} />
          <span>
            STITCH <small>& STYLE</small>
          </span>
        </Link>

        <div className="payments-nav-links">
          {navLinks.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={
                  location.pathname === item.path
                    ? "payments-active-link"
                    : ""
                }
              >
                <Icon size={15} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </div>

        <Link to="/login" className="payments-logout-btn">
          <LogOut size={16} />
          Logout
        </Link>
      </nav>

      {/* Hero */}
      <section className="payments-hero">
        <div>
          <p className="payments-eyebrow">YOUR ACCOUNT</p>
          <h1>Payments & Invoices</h1>
          <p>
            Manage your payments and keep track of your boutique invoices.
          </p>
        </div>

        <div className="payments-hero-icon">
          <Receipt size={42} />
        </div>
      </section>

      {/* Summary Cards */}
      <section className="payments-summary">
        <div className="payment-summary-card">
          <div className="payment-summary-icon paid-icon">
            <Wallet size={22} />
          </div>
          <div>
            <span>Total Paid</span>
            <h2>₹{totalPaid.toLocaleString("en-IN")}</h2>
          </div>
        </div>

        <div className="payment-summary-card">
          <div className="payment-summary-icon pending-icon">
            <Clock3 size={22} />
          </div>
          <div>
            <span>Pending Amount</span>
            <h2>₹{totalPending.toLocaleString("en-IN")}</h2>
          </div>
        </div>

        <div className="payment-summary-card">
          <div className="payment-summary-icon invoice-icon">
            <Receipt size={22} />
          </div>
          <div>
            <span>Total Transactions</span>
            <h2>{payments.length}</h2>
          </div>
        </div>
      </section>

      {/* Payment History */}
      <section className="payments-content">
        <div className="payments-heading">
          <p className="payments-eyebrow">TRANSACTION DETAILS</p>
          <h2>Payment History</h2>
          <p>View your recent payments and transaction information.</p>
        </div>

        <div className="payments-filters">
          {filters.map((filter) => (
            <button
              key={filter}
              className={
                activeFilter === filter ? "active-payment-filter" : ""
              }
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        {loading && <p>Loading payments...</p>}
        {error && <p>{error}</p>}

        <div className="payments-table-wrapper">
          <table className="payments-table">
            <thead>
              <tr>
                <th>Payment ID</th>
                <th>Service</th>
                <th>Date</th>
                <th>Payment Method</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {!loading && !error && filteredPayments.length > 0 ? (
                filteredPayments.map((payment) => (
                  <tr key={payment.id}>
                    <td>{payment.id}</td>
                    <td>{payment.service}</td>
                    <td>
                      <div className="payment-date">
                        <CalendarDays size={15} />
                        {payment.date}
                      </div>
                    </td>
                    <td>{payment.method || "-"}</td>
                    <td className="payment-amount">
                      ₹{Number(payment.amount || 0).toLocaleString("en-IN")}
                    </td>
                    <td>
                      <span
                        className={`payment-status ${payment.status.toLowerCase()}`}
                      >
                        {getStatusIcon(payment.status)}
                        {payment.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : !loading && !error ? (
                <tr>
                  <td colSpan="6" className="payments-empty">
                    {payments.length === 0
                      ? "No payment transactions found."
                      : `No ${activeFilter.toLowerCase()} transactions found.`}
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </section>

      {/* My Invoices */}
      <section className="my-invoices-section">
        <div className="payments-heading">
          <p className="payments-eyebrow">YOUR BILLING RECORDS</p>
          <h2>My Invoices</h2>
          <p>View and print your invoices for boutique orders.</p>
        </div>

        <div className="invoice-list">
          {!loading && !error && payments.length === 0 ? (
            <p>No invoices available yet.</p>
          ) : (
            payments.map((payment) => (
              <div className="invoice-card" key={payment.id}>
                <div className="invoice-card-icon">
                  <Receipt size={24} />
                </div>

                <div className="invoice-card-details">
                  <h3>{payment.invoice || "Invoice pending"}</h3>
                  <p>{payment.service}</p>
                  <span>Invoice Date: {payment.date}</span>
                </div>

                <div className="invoice-card-amount">
                  <small>Invoice Amount</small>
                  <strong>
                    ₹{Number(payment.amount || 0).toLocaleString("en-IN")}
                  </strong>
                  <span
                    className={`payment-status ${payment.status.toLowerCase()}`}
                  >
                    {getStatusIcon(payment.status)}
                    {payment.status}
                  </span>
                </div>

                <button
                  className="invoice-view-btn"
                  onClick={() => handleViewInvoice(payment)}
                >
                  <Eye size={15} />
                  View Invoice
                </button>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="payments-footer">
        <p>© 2026 STITCH & STYLE. Crafted with care.</p>
        <p>Made for your perfect fit.</p>
      </footer>

    </div>
  );
}

export default Payments;
