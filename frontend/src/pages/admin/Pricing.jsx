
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
  X,
  Tag
} from "lucide-react";
import "./Pricing.css";

const API_URL = "https://boutique-management-system-production-15d8f0bd.up.railway.app/api/services";

function Pricing() {
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    description: ""
  });

  // GET: Fetch services from backend
  const fetchServices = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Failed to fetch stitching services.");
      }

      const data = await response.json();

      const serviceList = Array.isArray(data)
        ? data
        : data.services || [];

      setServices(
        serviceList.map((item) => ({
          ...item,
          name: item.name ?? item.serviceName ?? item.service_name ?? "",
          category: item.category ?? "",
          price: Number(item.price ?? 0),
          description: item.description ?? ""
        }))
      );
    } catch (err) {
      console.error("Fetch services error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  // Search services
  const filteredServices = services.filter((service) =>
    `${service.name} ${service.category} ${service.description}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // Pricing statistics
  const totalServices = services.length;

  const averagePrice = totalServices
    ? Math.round(
        services.reduce(
          (total, service) => total + service.price,
          0
        ) / totalServices
      )
    : 0;

  // Open Add Modal
  const openAddModal = () => {
    setEditingItem(null);

    setFormData({
      name: "",
      category: "",
      price: "",
      description: ""
    });

    setShowModal(true);
  };

  // Open Edit Modal
  const openEditModal = (service) => {
    setEditingItem(service);

    setFormData({
      name: service.name,
      category: service.category,
      price: String(service.price),
      description: service.description
    });

    setShowModal(true);
  };

  // Handle input changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value
    }));
  };

  // POST and PUT: Add or update service
  const savePricing = async (event) => {
    event.preventDefault();

    const price = Number(formData.price);

    if (
      !formData.name.trim() ||
      !formData.category.trim() ||
      !Number.isFinite(price) ||
      price <= 0
    ) {
      alert("Please enter a service name, category and valid price.");
      return;
    }

    const serviceData = {
      serviceName: formData.name.trim(),
      category: formData.category.trim(),
      price: price,
      description: formData.description.trim()
    };

    try {
      setSaving(true);

      const url = editingItem
        ? `${API_URL}/${editingItem.id}`
        : API_URL;

      const response = await fetch(url, {
        method: editingItem ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(serviceData)
      });

      if (!response.ok) {
        throw new Error("Unable to save service details.");
      }

      await fetchServices();

      setShowModal(false);
      setEditingItem(null);

      setFormData({
        name: "",
        category: "",
        price: "",
        description: ""
      });

      alert(
        editingItem
          ? "Service price updated successfully!"
          : "New service added successfully!"
      );

    } catch (err) {
      console.error("Save pricing error:", err);
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  // DELETE: Delete service
  const deleteService = async (id) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this pricing item?"
      )
    ) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Unable to delete service.");
      }

      await fetchServices();

      alert("Service deleted successfully!");

    } catch (err) {
      console.error("Delete service error:", err);
      alert(err.message);
    }
  };

  return (
    <div className="pricing-page">

      {/* Navbar */}
      <nav className="pricing-navbar">
        <Link to="/" className="pricing-logo">
          <Scissors size={25} />
          <span>STITCH & STYLE</span>
        </Link>

        <div className="pricing-nav-links">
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

          <Link to="/admin/pricing" className="active">
            <IndianRupee size={16} />
            Set Pricing
          </Link>

          <Link to="/admin/order-progress">
            <ClipboardCheck size={16} />
            Order Progress & Payments
          </Link>
        </div>

        <Link to="/admin/login" className="pricing-logout">
          Logout <LogOut size={16} />
        </Link>
      </nav>

      {/* Banner */}
      <section className="pricing-banner">
        <div>
          <p className="pricing-eyebrow">ADMIN MANAGEMENT</p>
          <h1>Set Pricing</h1>
          <p>
            Manage stitching service prices and update your boutique rates.
          </p>
        </div>

        <div className="pricing-banner-icon">
          <IndianRupee size={55} />
        </div>
      </section>

      <main className="pricing-content">

        {/* Heading */}
        <div className="pricing-heading">
          <h2>Pricing Management</h2>
          <p>
            Set and manage prices for all your boutique stitching services.
          </p>
        </div>

        {/* Summary */}
        <div className="pricing-stats">
          <div className="pricing-stat-card">
            <div className="pricing-stat-icon">
              <Tag size={23} />
            </div>
            <div>
              <p>Total Services</p>
              <h3>{totalServices}</h3>
            </div>
          </div>

          <div className="pricing-stat-card">
            <div className="pricing-stat-icon">
              <IndianRupee size={23} />
            </div>
            <div>
              <p>Average Service Price</p>
              <h3>₹{averagePrice.toLocaleString("en-IN")}</h3>
            </div>
          </div>
        </div>

        {/* Pricing Table */}
        <section className="pricing-section">

          <div className="pricing-section-heading">
            <div>
              <h3>Stitching Service Prices</h3>
              <p>View, add, edit or remove service pricing.</p>
            </div>

            <button
              className="pricing-add-btn"
              onClick={openAddModal}
              disabled={loading}
            >
              <Plus size={18} />
              Add New Price
            </button>
          </div>

          <div className="pricing-toolbar">
            <div className="pricing-search">
              <Search size={19} />
              <input
                type="text"
                placeholder="Search by service name or category..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>

            <span className="pricing-count">
              {filteredServices.length} services found
            </span>
          </div>

          <div className="pricing-table-wrapper">
            <table className="pricing-table">
              <thead>
                <tr>
                  <th>Service ID</th>
                  <th>Service Name</th>
                  <th>Category</th>
                  <th>Description</th>
                  <th>Price</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="6" className="pricing-empty">
                      Loading services...
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td colSpan="6" className="pricing-empty">
                      {error}
                      <br />
                      <button onClick={fetchServices}>
                        Retry
                      </button>
                    </td>
                  </tr>
                ) : filteredServices.length > 0 ? (
                  filteredServices.map((service) => (
                    <tr key={service.id}>
                      <td className="pricing-id">
                        #{String(service.id).slice(-4)}
                      </td>

                      <td className="pricing-service-name">
                        {service.name}
                      </td>

                      <td>{service.category}</td>

                      <td>{service.description}</td>

                      <td className="pricing-amount">
                        ₹{service.price.toLocaleString("en-IN")}
                      </td>

                      <td>
                        <div className="pricing-actions">
                          <button
                            title="Edit price"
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
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="pricing-empty">
                      No matching services found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

      </main>

      {/* Add / Edit Modal */}
      {showModal && (
        <div className="pricing-modal-overlay">
          <div className="pricing-modal">

            <div className="pricing-modal-header">
              <div>
                <h2>
                  {editingItem ? "Edit Service Price" : "Add New Price"}
                </h2>

                <p>
                  Enter the stitching service pricing details.
                </p>
              </div>

              <button
                className="pricing-close"
                type="button"
                onClick={() => setShowModal(false)}
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={savePricing}>
              <label>Service Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter service name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <label>Category</label>
              <input
                type="text"
                name="category"
                placeholder="Enter service category"
                value={formData.category}
                onChange={handleChange}
                required
              />

              <label>Service Price (₹)</label>
              <input
                type="number"
                name="price"
                min="1"
                placeholder="Enter price"
                value={formData.price}
                onChange={handleChange}
                required
              />

              <label>Description</label>
              <textarea
                name="description"
                placeholder="Enter service description"
                rows="3"
                value={formData.description}
                onChange={handleChange}
              />

              <div className="pricing-modal-actions">
                <button
                  type="button"
                  className="pricing-cancel-btn"
                  onClick={() => setShowModal(false)}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="pricing-save-btn"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editingItem
                      ? "Save Changes"
                      : "Add Price"}
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="pricing-footer">
        <p>
          © 2026 Stitch & Style Boutique. All rights reserved.
        </p>
      </footer>

    </div>
  );
}

export default Pricing;
