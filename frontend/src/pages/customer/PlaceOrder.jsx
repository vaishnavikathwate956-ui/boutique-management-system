
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Scissors,
  ArrowLeft,
  CalendarDays,
  ShoppingBag,
  CheckCircle2
} from "lucide-react";
import "./PlaceOrder.css";

function PlaceOrder() {
  const location = useLocation();
  const navigate = useNavigate();

  const service = location.state?.service;

  const [deliveryDate, setDeliveryDate] = useState("");
  const [instructions, setInstructions] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  // Redirect if no service was selected
  if (!service) {
    return (
      <div className="place-order-page">
        <div className="place-order-card">
          <h2>No service selected</h2>
          <p>Please select a stitching service first.</p>
          <Link to="/services" className="place-order-button">
            Browse Services
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmit = async (event) => {
    event.preventDefault();

    const customerId = localStorage.getItem("customerId");

    if (!customerId) {
      setError("Please log in before placing an order.");
      return;
    }

    if (!deliveryDate) {
      setError("Please select your preferred delivery date.");
      return;
    }

    setLoading(true);
    setError("");

   const orderData = {
  serviceId: service.id,
  specialInstructions: instructions,
  preferredDeliveryDate: deliveryDate
};

    try {
      const response = await fetch(
        `https://boutique-management-system-production-15d8f0bd.up.railway.app/api/orders/${customerId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(orderData)
        }
      );

      if (!response.ok) {
        const message = await response.text();
        throw new Error(message || "Failed to place order.");
      }

      setSuccess(true);
    } catch (err) {
      console.error("Place Order Error:", err);
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="place-order-page">
        <div className="place-order-card place-order-success">
          <CheckCircle2 size={55} />
          <h1>Order Placed Successfully!</h1>
          <p>
            Your {service.title} order has been submitted.
            You can check its progress in My Orders.
          </p>

          <button
            className="place-order-button"
            onClick={() => navigate("/orders")}
          >
            View My Orders
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="place-order-page">

      {/* Navbar */}
      <nav className="place-order-navbar">
        <Link to="/services" className="place-order-logo">
          <Scissors size={25} />
          <span>STITCH & STYLE</span>
        </Link>

        <Link to="/services" className="place-order-back">
          <ArrowLeft size={16} />
          Back to Services
        </Link>
      </nav>

      {/* Heading */}
      <section className="place-order-hero">
        <p>LET'S CREATE SOMETHING BEAUTIFUL</p>
        <h1>Place Your Order</h1>
        <span>
          Share your requirements and let us create your perfect outfit.
        </span>
      </section>

      {/* Form */}
      <section className="place-order-content">
        <form onSubmit={handleSubmit} className="place-order-card">

          <div className="place-order-section-heading">
            <ShoppingBag size={22} />
            <h2>Selected Service</h2>
          </div>

          <div className="selected-service">
            {service.image && (
              <img src={service.image} alt={service.title} />
            )}

            <div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          </div>

          <div className="place-order-divider"></div>

          <div className="place-order-section-heading">
            <CalendarDays size={22} />
            <h2>Order Details</h2>
          </div>

          <div className="place-order-field">
            <label htmlFor="deliveryDate">
              Preferred Delivery Date
            </label>

            <input
              type="date"
              id="deliveryDate"
              value={deliveryDate}
              min={new Date().toLocaleDateString("en-CA")}
              onChange={(event) => setDeliveryDate(event.target.value)}
              required
            />
          </div>

          <div className="place-order-field">
            <label htmlFor="instructions">
              Additional Instructions
            </label>

            <textarea
              id="instructions"
              rows="5"
              placeholder="Describe any special requirements for your outfit..."
              value={instructions}
              onChange={(event) => setInstructions(event.target.value)}
            />
          </div>

          {error && (
            <p className="place-order-error">{error}</p>
          )}

          <div className="place-order-submit">
            <button
              type="submit"
              className="place-order-button"
              disabled={loading}
            >
              {loading ? "Placing Order..." : "Confirm Order"}
            </button>
          </div>

        </form>
      </section>

      {/* Footer */}
      <footer className="place-order-footer">
        <p>© 2026 STITCH & STYLE. Crafted with care.</p>
        <p>Made for your perfect fit.</p>
      </footer>

    </div>
  );
}

export default PlaceOrder;
