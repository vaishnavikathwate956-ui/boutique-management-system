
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
  Plus,
  Pencil,
  Trash2,
  X
} from "lucide-react";

import "./ServicesOrders.css";

const API_URL = "https://boutique-management-system-production-15d8f0bd.up.railway.app/api/orders";

function ServicesOrders() {
  const [activeTab, setActiveTab] = useState("orders");
  const [search, setSearch] = useState("");

  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [orderError, setOrderError] = useState("");

  const [services, setServices] = useState([
    {
      id: 1,
      name: "Designer Blouse",
      description: "Custom blouse stitching and designing",
      price: 1200
    },
    {
      id: 2,
      name: "Traditional Kurti",
      description: "Traditional and modern kurti stitching",
      price: 1800
    },
    {
      id: 3,
      name: "Party Wear Dress",
      description: "Custom party wear dress stitching",
      price: 2500
    },
    {
      id: 4,
      name: "Salwar Suit",
      description: "Salwar kameez and suit stitching",
      price: 2000
    }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [serviceName, setServiceName] = useState("");
  const [serviceDescription, setServiceDescription] = useState("");
  const [servicePrice, setServicePrice] = useState("");

  // Fetch all customer orders
  const fetchOrders = async () => {
    try {
      setLoadingOrders(true);
      setOrderError("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error(
          `Unable to fetch customer orders. Server error: ${response.status}`
        );
      }

      const data = await response.json();

      if (!Array.isArray(data)) {
        throw new Error("Invalid orders response from backend.");
      }

      setOrders(data);

    } catch (error) {
      console.error("Order fetching error:", error);
      setOrderError(error.message);

    } finally {
      setLoadingOrders(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Filter customer orders
  const filteredOrders = orders.filter((order) =>
    `${order.id ?? ""} ${order.customer ?? ""} ${order.service ?? ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // Filter services
  const filteredServices = services.filter((service) =>
    `${service.name} ${service.description}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // Format order date
  const formatDate = (date) => {
    if (!date) return "Not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Not available";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  // Update order status in backend
  const updateOrderStatus = async (id, status) => {
    try {
      const response = await fetch(`${API_URL}/${id}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ status })
      });

      if (!response.ok) {
        throw new Error("Unable to update order status.");
      }

      const updatedOrder = await response.json();

      setOrders((current) =>
        current.map((order) =>
          order.id === id
            ? { ...order, status: updatedOrder.status }
            : order
        )
      );

      alert("Order status updated successfully!");

    } catch (error) {
      console.error("Status update error:", error);
      alert(error.message);
      fetchOrders();
    }
  };

  const openAddModal = () => {
    setEditingService(null);
    setServiceName("");
    setServiceDescription("");
    setServicePrice("");
    setShowModal(true);
  };

  const openEditModal = (service) => {
    setEditingService(service);
    setServiceName(service.name);
    setServiceDescription(service.description);
    setServicePrice(service.price);
    setShowModal(true);
  };

  // Services are local until their backend API is connected
  const saveService = (event) => {
    event.preventDefault();

    if (
      !serviceName.trim() ||
      !servicePrice ||
      Number(servicePrice) <= 0
    ) {
      alert("Please enter a service name and a valid price.");
      return;
    }

    if (editingService) {
      setServices((current) =>
        current.map((service) =>
          service.id === editingService.id
            ? {
                ...service,
                name: serviceName,
                description: serviceDescription,
                price: Number(servicePrice)
              }
            : service
        )
      );
    } else {
      setServices((current) => [
        ...current,
        {
          id: Date.now(),
          name: serviceName,
          description: serviceDescription,
          price: Number(servicePrice)
        }
      ]);
    }

    setShowModal(false);
  };

  const deleteService = (id) => {
    if (window.confirm("Are you sure you want to delete this service?")) {
      setServices((current) =>
        current.filter((service) => service.id !== id)
      );
    }
  };

  return (
    <div className="services-orders-page">

      {/* Navbar */}
      <nav className="so-navbar">
        <Link to="/" className="so-logo">
          <Scissors size={25} />
          <span>STITCH & STYLE</span>
        </Link>

        <div className="so-nav-links">
          <Link to="/admin/services-orders" className="active">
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

          <Link to="/admin/order-progress">
            <ClipboardCheck size={16} />
            Order Progress & Payments
          </Link>
        </div>

        <Link to="/admin/login" className="so-logout">
          Logout <LogOut size={16} />
        </Link>
      </nav>

      {/* Header */}
      <section className="so-banner">
        <div>
          <p className="so-eyebrow">ADMIN MANAGEMENT</p>
          <h1>Stitching Services & Orders</h1>
          <p>
            Manage customer orders and your boutique stitching services.
          </p>
        </div>

        <div className="so-banner-icon">
          <Scissors size={55} />
        </div>
      </section>

      <main className="so-content">

        {/* Tabs */}
        <div className="so-heading-row">
          <div>
            <h2>Manage Your Boutique</h2>
            <p>View orders and manage available stitching services.</p>
          </div>
        </div>

        <div className="so-tabs">
          <button
            className={activeTab === "orders" ? "selected" : ""}
            onClick={() => {
              setActiveTab("orders");
              setSearch("");
            }}
          >
            <ShoppingBag size={17} />
            Customer Orders ({orders.length})
          </button>

          <button
            className={activeTab === "services" ? "selected" : ""}
            onClick={() => {
              setActiveTab("services");
              setSearch("");
            }}
          >
            <Scissors size={17} />
            Stitching Services ({services.length})
          </button>
        </div>

        {/* Search and action */}
        <div className="so-toolbar">
          <div className="so-search">
            <Search size={19} />
            <input
              type="text"
              placeholder={
                activeTab === "orders"
                  ? "Search by order ID, customer or service..."
                  : "Search stitching services..."
              }
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          {activeTab === "services" && (
            <button className="so-add-btn" onClick={openAddModal}>
              <Plus size={18} />
              Add New Service
            </button>
          )}
        </div>

        {/* Customer Orders */}
        {activeTab === "orders" && (
          <section className="so-table-section">
            <div className="so-section-title">
              <h3>Customer Orders</h3>
              <span>{filteredOrders.length} orders found</span>
            </div>

            {loadingOrders ? (
              <p className="so-empty">Loading customer orders...</p>
            ) : orderError ? (
              <div className="so-empty">
                <p>{orderError}</p>
                <button onClick={fetchOrders}>Try Again</button>
              </div>
            ) : (
              <div className="so-table-wrapper">
                <table className="so-table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer Name</th>
                      <th>Stitching Service</th>
                      <th>Order Date</th>
                      <th>Amount</th>
                      <th>Order Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredOrders.map((order) => {
                      const status = order.status || "Pending";

                      return (
                        <tr key={order.id}>
                          <td className="so-order-id">
                            ORD{String(order.id).padStart(3, "0")}
                          </td>

                          <td>{order.customer || "Customer not found"}</td>

                          <td>{order.service || "Service not available"}</td>

                          <td>{formatDate(order.date)}</td>

                          <td>Not set</td>

                          <td>
                            <select
                              className={`so-status ${status
                                .toLowerCase()
                                .replace(" ", "-")}`}
                              value={status}
                              onChange={(event) =>
                                updateOrderStatus(
                                  order.id,
                                  event.target.value
                                )
                              }
                            >
                              <option>Pending</option>
                              <option>In Progress</option>
                              <option>Completed</option>
                              <option>Cancelled</option>
                            </select>
                          </td>
                        </tr>
                      );
                    })}

                    {filteredOrders.length === 0 && (
                      <tr>
                        <td colSpan="6" className="so-empty">
                          No matching orders found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {/* Services */}
        {activeTab === "services" && (
          <section className="so-services-section">
            <div className="so-section-title">
              <h3>Available Stitching Services</h3>
              <span>{filteredServices.length} services found</span>
            </div>

            <div className="so-service-grid">
              {filteredServices.map((service) => (
                <div className="so-service-card" key={service.id}>
                  <div className="so-service-icon">
                    <Scissors size={25} />
                  </div>

                  <h3>{service.name}</h3>
                  <p>{service.description || "No description added."}</p>

                  <div className="so-service-bottom">
                    <strong>
                      ₹{service.price.toLocaleString("en-IN")}
                    </strong>

                    <div className="so-service-actions">
                      <button
                        title="Edit service"
                        onClick={() => openEditModal(service)}
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        title="Delete service"
                        onClick={() => deleteService(service.id)}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {filteredServices.length === 0 && (
                <p className="so-empty">No matching services found.</p>
              )}
            </div>
          </section>
        )}
      </main>

      {/* Add / Edit Service Modal */}
      {showModal && (
        <div className="so-modal-overlay">
          <div className="so-modal">
            <div className="so-modal-header">
              <div>
                <h2>
                  {editingService ? "Edit Service" : "Add New Service"}
                </h2>
                <p>Enter the stitching service details below.</p>
              </div>

              <button
                className="so-close"
                onClick={() => setShowModal(false)}
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={saveService}>
              <label>Service Name</label>
              <input
                type="text"
                placeholder="Enter service name"
                value={serviceName}
                onChange={(event) => setServiceName(event.target.value)}
                required
              />

              <label>Description</label>
              <textarea
                placeholder="Enter service description"
                value={serviceDescription}
                onChange={(event) =>
                  setServiceDescription(event.target.value)
                }
                rows="3"
              />

              <label>Price (₹)</label>
              <input
                type="number"
                min="1"
                placeholder="Enter service price"
                value={servicePrice}
                onChange={(event) => setServicePrice(event.target.value)}
                required
              />

              <div className="so-modal-actions">
                <button
                  type="button"
                  className="so-cancel-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="so-save-btn">
                  {editingService ? "Save Changes" : "Add Service"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="so-footer">
        <p>© 2026 Stitch & Style Boutique. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default ServicesOrders;
