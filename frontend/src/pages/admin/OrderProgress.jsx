
import { useEffect, useMemo, useState } from "react";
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
  CheckCircle,
  Clock,
  Wallet
} from "lucide-react";
import "./OrderProgress.css";

const API = "https://boutique-management-system-production-15d8f0bd.up.railway.app/api";

function OrderProgress() {
  const [search, setSearch] = useState("");
  const [orders, setOrders] = useState([]);
  const [payments, setPayments] = useState([]);
  const [services, setServices] = useState([]);
  const [paymentInputs, setPaymentInputs] = useState({});
  const [paymentMethods, setPaymentMethods] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Load orders, payments and services from backend
  const loadData = async () => {
    setLoading(true);
    setError("");

    try {
      const [ordersResponse, paymentsResponse, servicesResponse] =
        await Promise.all([
          fetch(`${API}/orders`),
          fetch(`${API}/payments`),
          fetch(`${API}/services`)
        ]);

      if (!ordersResponse.ok) {
        throw new Error("Unable to fetch orders.");
      }

      if (!paymentsResponse.ok) {
        throw new Error("Unable to fetch payments.");
      }

      if (!servicesResponse.ok) {
        throw new Error("Unable to fetch services.");
      }

      const [ordersData, paymentsData, servicesData] =
        await Promise.all([
          ordersResponse.json(),
          paymentsResponse.json(),
          servicesResponse.json()
        ]);

      setOrders(ordersData);
      setPayments(paymentsData);
      setServices(servicesData);
    } catch (err) {
      setError(
        err.message || "Backend connection failed. Please check the server."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Find the service price using service ID or service name
  const getOrderAmount = (order) => {
    if (Number(order.amount) > 0) {
      return Number(order.amount);
    }

    const matchingService = services.find(
      (service) => Number(service.id) === Number(order.serviceId)
    ) || services.find(
      (service) =>
        service.serviceName?.trim().toLowerCase() ===
        order.service?.trim().toLowerCase()
    );

    return Number(matchingService?.price || 0);
  };

  // Calculate actual paid amount from saved payment records
  const getPaidAmount = (orderId) => {
    return payments
      .filter(
        (payment) =>
          Number(payment.orderId) === Number(orderId) &&
          payment.status === "Paid"
      )
      .reduce(
        (total, payment) => total + Number(payment.amount || 0),
        0
      );
  };

  // Calculate payment status
  const getPaymentStatus = (order) => {
    const amount = getOrderAmount(order);
    const paid = getPaidAmount(order.id);

    if (paid <= 0) return "Pending";
    if (amount > 0 && paid >= amount) return "Paid";

    return "Partially Paid";
  };

  // Search orders
  const filteredOrders = useMemo(() => {
    return orders.filter((order) =>
      `${order.id} ${order.customer} ${order.service} ${order.tailorName || ""}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [orders, search]);

  // Update order progress in database
  const updateOrderProgress = async (orderId, status) => {
    setError("");
    setMessage("");

    try {
      const response = await fetch(
        `${API}/orders/${orderId}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ status })
        }
      );

      if (!response.ok) {
        throw new Error("Unable to update order progress.");
      }

      setOrders((current) =>
        current.map((order) =>
          Number(order.id) === Number(orderId)
            ? { ...order, status }
            : order
        )
      );

      setMessage("Order progress updated successfully.");
    } catch (err) {
      setError(err.message);
    }
  };

  // Record a real payment
  const recordPayment = async (order) => {
    const amount = Number(paymentInputs[order.id]);
    const method = paymentMethods[order.id] || "Cash";

    if (!Number.isFinite(amount) || amount <= 0) {
      setError("Please enter a valid payment amount.");
      return;
    }

    const orderAmount = getOrderAmount(order);
    const alreadyPaid = getPaidAmount(order.id);
    const remaining = orderAmount - alreadyPaid;

    if (orderAmount <= 0) {
      setError("The service price is not available for this order.");
      return;
    }

    if (amount > remaining) {
      setError(
        `Payment cannot exceed the remaining amount of ₹${remaining}.`
      );
      return;
    }

    if (!order.customerId) {
      setError(
        "Customer ID is missing. Please update the AdminOrderResponse in the backend."
      );
      return;
    }

    setError("");
    setMessage("");

    try {
      const response = await fetch(`${API}/payments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          customerId: order.customerId,
          orderId: order.id,
          service: order.service,
          amount: amount,
          method: method,
          status: "Paid"
        })
      });

      if (!response.ok) {
        const details = await response.text();
        throw new Error(details || "Unable to save payment.");
      }

      setPaymentInputs((current) => ({
        ...current,
        [order.id]: ""
      }));

      await loadData();
      setMessage("Payment recorded successfully!");
    } catch (err) {
      setError(err.message);
    }
  };

  // Summary calculations
  const totalOrders = orders.length;

  const completedOrders = orders.filter(
    (order) => order.status === "Completed"
  ).length;

  const pendingPayments = orders.filter(
    (order) => getPaymentStatus(order) !== "Paid"
  ).length;

  const totalCollected = orders.reduce(
    (total, order) => total + getPaidAmount(order.id),
    0
  );

  const totalAmount = orders.reduce(
    (total, order) => total + getOrderAmount(order),
    0
  );

  const remainingAmount = Math.max(
    0,
    totalAmount - totalCollected
  );

  const money = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN")}`;

  return (
    <div className="progress-page">

      {/* Navbar */}
      <nav className="progress-navbar">
        <Link to="/" className="progress-logo">
          <Scissors size={25} />
          <span>STITCH & STYLE</span>
        </Link>

        <div className="progress-nav-links">
          <Link to="/admin/services-orders">
            <ShoppingBag size={16} />
            Stitching Services & Orders
          </Link>

          <Link to="/admin/measurements">
            <Ruler size={16} />
            Customer Measurements
          </Link>

          <Link to="/admin/assign-tailors">
            <Users size={16} />
            Assign Tailors
          </Link>

          <Link to="/admin/pricing">
            <IndianRupee size={16} />
            Set Pricing
          </Link>

          <Link to="/admin/order-progress" className="active">
            <ClipboardCheck size={16} />
            Order Progress & Payments
          </Link>
        </div>

        <Link to="/admin/login" className="progress-logout">
          Logout <LogOut size={16} />
        </Link>
      </nav>

      {/* Banner */}
      <section className="progress-banner">
        <div>
          <p className="progress-eyebrow">ADMIN MANAGEMENT</p>
          <h1>Order Progress & Payments</h1>
          <p>
            Track stitching progress and manage customer payments.
          </p>
        </div>

        <ClipboardCheck
          size={55}
          className="progress-banner-icon"
        />
      </section>

      <main className="progress-content">

        {/* Heading */}
        <div className="progress-heading">
          <h2>Order & Payment Overview</h2>
          <p>Monitor order completion and payment collection.</p>
        </div>

        {/* Messages */}
        {error && (
          <p
            role="alert"
            style={{ color: "#b42318", margin: "12px 0" }}
          >
            {error}
          </p>
        )}

        {message && (
          <p
            role="status"
            style={{ color: "#247044", margin: "12px 0" }}
          >
            {message}
          </p>
        )}

        {/* Summary Cards */}
        <div className="progress-stats">

          <div className="progress-stat-card">
            <div className="progress-stat-icon">
              <ShoppingBag size={22} />
            </div>
            <div>
              <p>Total Orders</p>
              <h3>{totalOrders}</h3>
            </div>
          </div>

          <div className="progress-stat-card">
            <div className="progress-stat-icon">
              <CheckCircle size={22} />
            </div>
            <div>
              <p>Completed Orders</p>
              <h3>{completedOrders}</h3>
            </div>
          </div>

          <div className="progress-stat-card">
            <div className="progress-stat-icon">
              <Clock size={22} />
            </div>
            <div>
              <p>Pending Payments</p>
              <h3>{pendingPayments}</h3>
            </div>
          </div>

          <div className="progress-stat-card">
            <div className="progress-stat-icon">
              <Wallet size={22} />
            </div>
            <div>
              <p>Total Collected</p>
              <h3>{money(totalCollected)}</h3>
            </div>
          </div>

        </div>

        {/* Payment Summary */}
        <section className="progress-payment-summary">
          <div>
            <p>Total Order Value</p>
            <h3>{money(totalAmount)}</h3>
          </div>

          <div>
            <p>Amount Collected</p>
            <h3>{money(totalCollected)}</h3>
          </div>

          <div>
            <p>Remaining Amount</p>
            <h3>{money(remainingAmount)}</h3>
          </div>
        </section>

        {/* Orders Table */}
        <section className="progress-section">

          <div className="progress-section-heading">
            <div>
              <h3>Manage Orders</h3>
              <p>Update order progress and record customer payments.</p>
            </div>

            <span>{filteredOrders.length} orders found</span>
          </div>

          <div className="progress-search">
            <Search size={19} />
            <input
              type="text"
              placeholder="Search by order ID, customer or tailor..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="progress-table-wrapper">
            <table className="progress-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Service</th>
                  <th>Tailor</th>
                  <th>Order Amount</th>
                  <th>Paid Amount</th>
                  <th>Remaining</th>
                  <th>Order Progress</th>
                  <th>Payment Status</th>
                  <th>Record Payment</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="10" className="progress-empty">
                      Loading orders and payments...
                    </td>
                  </tr>
                ) : filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan="10" className="progress-empty">
                      No matching orders found.
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((order) => {
                    const amount = getOrderAmount(order);
                    const paid = getPaidAmount(order.id);
                    const remaining = Math.max(0, amount - paid);

                    return (
                      <tr key={order.id}>

                        <td className="progress-order-id">
                          ORD{String(order.id).padStart(3, "0")}
                        </td>

                        <td>{order.customer}</td>
                        <td>{order.service}</td>
                        <td>{order.tailorName || "Not Assigned"}</td>

                        <td>{money(amount)}</td>

                        <td className="progress-paid">
                          {money(paid)}
                        </td>

                        <td className="progress-remaining">
                          {money(remaining)}
                        </td>

                        <td>
                          <select
                            className="progress-select"
                            value={order.status}
                            onChange={(event) =>
                              updateOrderProgress(
                                order.id,
                                event.target.value
                              )
                            }
                          >
                            <option value="Pending">Pending</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>

                        <td>
                          <span>{getPaymentStatus(order)}</span>
                        </td>

                        <td>
                          {remaining > 0 && amount > 0 ? (
                            <div
                              style={{
                                display: "flex",
                                flexDirection: "column",
                                gap: "6px",
                                minWidth: "130px"
                              }}
                            >
                              <input
                                type="number"
                                min="0.01"
                                max={remaining}
                                step="0.01"
                                placeholder="Amount ₹"
                                value={paymentInputs[order.id] || ""}
                                onChange={(event) =>
                                  setPaymentInputs((current) => ({
                                    ...current,
                                    [order.id]: event.target.value
                                  }))
                                }
                                style={{
                                  width: "100%",
                                  boxSizing: "border-box",
                                  padding: "7px",
                                  border: "1px solid #d8cec4",
                                  borderRadius: "5px"
                                }}
                              />

                              <select
                                value={paymentMethods[order.id] || "Cash"}
                                onChange={(event) =>
                                  setPaymentMethods((current) => ({
                                    ...current,
                                    [order.id]: event.target.value
                                  }))
                                }
                                style={{
                                  width: "100%",
                                  padding: "7px",
                                  border: "1px solid #d8cec4",
                                  borderRadius: "5px"
                                }}
                              >
                                <option value="Cash">Cash</option>
                                <option value="UPI">UPI</option>
                                <option value="Card">Card</option>
                                <option value="Bank Transfer">Bank Transfer</option>
                              </select>

                              <button
                                type="button"
                                onClick={() => recordPayment(order)}
                                style={{
                                  padding: "7px 9px",
                                  border: 0,
                                  borderRadius: "5px",
                                  cursor: "pointer"
                                }}
                              >
                                Add Payment
                              </button>
                            </div>
                          ) : (
                            <span>
                              {amount <= 0 ? "Price unavailable" : "Fully Paid"}
                            </span>
                          )}
                        </td>

                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

        </section>
      </main>

      {/* Footer */}
      <footer className="progress-footer">
        <p>© 2026 Stitch & Style Boutique. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default OrderProgress;
