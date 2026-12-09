
import { useState, useEffect } from "react";

import {
  Scissors,
  Search,
  Ruler,
  Pencil,
  X,
  Save,
  ShoppingBag,
  Users,
  IndianRupee,
  ClipboardCheck,
  LogOut
} from "lucide-react";

import { Link } from "react-router-dom";
import "./Measurements.css";

const API_URL = "https://boutique-management-system-production-15d8f0bd.up.railway.app/api/measurements";

function Measurements() {

  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");

  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [formData, setFormData] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Fetch all customer measurements from backend
  const fetchMeasurements = async () => {

    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Unable to fetch customer measurements.");
      }

      const data = await response.json();

      setCustomers(data);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMeasurements();
  }, []);

  // Search customers
  const filteredCustomers = customers.filter((customer) =>
    `${customer.name} ${customer.customerId} ${customer.phone}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // Open edit modal
  const handleEdit = (customer) => {

    setSelectedCustomer(customer);

    setFormData({
      bust: customer.bust || "",
      waist: customer.waist || "",
      hip: customer.hip || "",
      shoulder: customer.shoulder || "",
      armhole: customer.armhole || "",
      sleeveLength: customer.sleeveLength || "",
      blouseLength: customer.blouseLength || "",
      kurtiLength: customer.kurtiLength || "",
      pantLength: customer.pantLength || "",
      inseam: customer.inseam || "",
      notes: customer.notes || ""
    });

    setMessage("");
  };

  // Handle input changes
  const handleChange = (event) => {

    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // Save updated measurements to backend
  const handleSave = async (event) => {

    event.preventDefault();

    try {

      const response = await fetch(
        `${API_URL}/${selectedCustomer.customerId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        }
      );

      if (!response.ok) {
        throw new Error("Unable to update measurements.");
      }

      const updatedMeasurement = await response.json();

      setCustomers((previous) =>
        previous.map((customer) =>
          customer.customerId === selectedCustomer.customerId
            ? {
                ...customer,
                ...updatedMeasurement
              }
            : customer
        )
      );

      setSelectedCustomer(null);
      setFormData(null);

      setMessage("Measurements updated successfully.");

    } catch (err) {
      setError(err.message);
    }
  };

  // Close modal
  const closeModal = () => {
    setSelectedCustomer(null);
    setFormData(null);
  };

  return (

    <div className="measurements-page">

      {/* Navbar */}
      <nav className="measurements-navbar">

        <Link to="/" className="measurements-logo">
          <Scissors size={25} />
          <span>STITCH & STYLE</span>
        </Link>

        <div className="measurements-nav-links">

          <Link to="/admin/services-orders">
            <ShoppingBag size={15} />
            Stitching Services & Orders
          </Link>

          <Link
            to="/admin/measurements"
            className="active"
          >
            <Ruler size={15} />
            Customer Measurements
          </Link>

          <Link to="/admin/assign-tailors">
            <Users size={15} />
            Assign Tailors
          </Link>

          <Link to="/admin/pricing">
            <IndianRupee size={15} />
            Set Pricing
          </Link>

          <Link to="/admin/order-progress">
            <ClipboardCheck size={15} />
            Order Progress & Payments
          </Link>

        </div>

        <Link to="/admin/login" className="measurements-logout">
          Logout <LogOut size={15} />
        </Link>

      </nav>

      {/* Page Heading */}
      <section className="measurements-banner">

        <p className="measurements-eyebrow">
          <Ruler size={15} />
          CUSTOMER DETAILS
        </p>

        <h1>Customer Measurements</h1>

        <p>
          View and update customer measurements for accurate
          stitching and a perfect fit.
        </p>

      </section>

      {/* Measurements Content */}
      <main className="measurements-content">

        <div className="measurements-heading">

          <div>
            <h2>Measurement Records</h2>
            <p>Manage customer measurement information.</p>
          </div>

          <div className="measurements-count">
            Total Customers: {customers.length}
          </div>

        </div>

        {/* Search */}
        <div className="measurements-search">

          <Search size={19} />

          <input
            type="text"
            placeholder="Search by customer name, customer ID or phone..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

        </div>

        {/* Success Message */}
        {message && (
          <p>{message}</p>
        )}

        {/* Error Message */}
        {error && (
          <p style={{ color: "red" }}>{error}</p>
        )}

        {/* Measurements Table */}
        <div className="measurements-table-wrapper">

          <table className="measurements-table">

            <thead>
              <tr>
                <th>Customer ID</th>
                <th>Customer Name</th>
                <th>Contact</th>
                <th>Bust</th>
                <th>Waist</th>
                <th>Hip</th>
                <th>Shoulder</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {loading ? (

                <tr>
                  <td colSpan="8" className="measurements-empty">
                    Loading measurements...
                  </td>
                </tr>

              ) : filteredCustomers.length > 0 ? (

                filteredCustomers.map((customer) => (

                  <tr key={customer.id}>

                    <td>{customer.customerId}</td>

                    <td>{customer.name}</td>

                    <td>{customer.phone}</td>

                    <td>{customer.bust || "-" }"</td>

                    <td>{customer.waist || "-"}"</td>

                    <td>{customer.hip || "-"}"</td>

                    <td>{customer.shoulder || "-"}"</td>

                    <td>

                      <button
                        className="measurements-edit-btn"
                        onClick={() => handleEdit(customer)}
                      >
                        <Pencil size={14} />
                        Edit
                      </button>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>
                  <td colSpan="8" className="measurements-empty">
                    No customer measurement records found.
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

        <p className="measurements-note">
          All measurements are displayed in inches.
        </p>

      </main>

      {/* Edit Measurement Modal */}
      {selectedCustomer && formData && (

        <div className="measurements-modal-overlay">

          <div className="measurements-modal">

            <div className="measurements-modal-header">

              <div>

                <p className="measurements-eyebrow">
                  UPDATE DETAILS
                </p>

                <h2>Edit Measurements</h2>

                <p>
                  {selectedCustomer.name} · Customer ID: {selectedCustomer.customerId}
                </p>

              </div>

              <button
                type="button"
                className="measurements-close-btn"
                onClick={closeModal}
                aria-label="Close"
              >
                <X size={21} />
              </button>

            </div>

            <form onSubmit={handleSave}>

              <div className="measurements-form-grid">

                {[
                  ["bust", "Bust"],
                  ["waist", "Waist"],
                  ["hip", "Hip"],
                  ["shoulder", "Shoulder"],
                  ["armhole", "Armhole"],
                  ["sleeveLength", "Sleeve Length"],
                  ["blouseLength", "Blouse Length"],
                  ["kurtiLength", "Kurti Length"],
                  ["pantLength", "Pant Length"],
                  ["inseam", "Inseam"]
                ].map(([field, label]) => (

                  <div className="measurements-field" key={field}>

                    <label htmlFor={field}>
                      {label} (inches)
                    </label>

                    <input
                      id={field}
                      name={field}
                      type="number"
                      min="0"
                      step="0.5"
                      value={formData[field]}
                      onChange={handleChange}
                    />

                  </div>

                ))}

              </div>

              <div className="measurements-field">

                <label htmlFor="notes">
                  Additional Notes
                </label>

                <textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows="3"
                />

              </div>

              <div className="measurements-modal-actions">

                <button
                  type="button"
                  className="measurements-cancel-btn"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="measurements-save-btn"
                >
                  <Save size={16} />
                  Save Changes
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

      {/* Footer */}
      <footer className="measurements-footer">

        <h3>STITCH & STYLE</h3>

        <p>Every stitch tells a story.</p>

      </footer>

    </div>

  );
}

export default Measurements;
