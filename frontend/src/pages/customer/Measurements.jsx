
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
  Sparkles,
  Save
} from "lucide-react";

import { Link, useLocation } from "react-router-dom";
import "./Measurements.css";

function Measurements() {
  const location = useLocation();

  const [measurements, setMeasurements] = useState({
    bust: "",
    waist: "",
    hip: "",
    shoulder: "",
    armhole: "",
    sleeveLength: "",
    blouseLength: "",
    kurtiLength: "",
    pantLength: "",
    inseam: "",
    notes: ""
  });

  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);

  // Load measurements from backend
  useEffect(() => {
    const customerId = localStorage.getItem("customerId");

    if (!customerId) {
      alert("Please login first.");
      return;
    }

    fetch(`https://boutique-management-system-production-15d8f0bd.up.railway.app/api/measurements/${customerId}`)
      .then((response) => {
        if (response.status === 404) {
          return null;
        }

        if (!response.ok) {
          throw new Error("Failed to load measurements");
        }

        return response.json();
      })
      .then((data) => {
        if (data) {
          setMeasurements({
            bust: data.bust || "",
            waist: data.waist || "",
            hip: data.hip || "",
            shoulder: data.shoulder || "",
            armhole: data.armhole || "",
            sleeveLength: data.sleeveLength || "",
            blouseLength: data.blouseLength || "",
            kurtiLength: data.kurtiLength || "",
            pantLength: data.pantLength || "",
            inseam: data.inseam || "",
            notes: data.notes || ""
          });
        }
      })
      .catch((error) => {
        console.error("Measurements Fetch Error:", error);
        alert("Unable to load measurements.");
      });
  }, []);

  const navLinks = [
    { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { label: "Services", path: "/services", icon: Scissors },
    { label: "Measurements", path: "/measurements", icon: Ruler },
    { label: "Design", path: "/design-preferences", icon: Palette },
    { label: "My Orders", path: "/orders", icon: ShoppingBag },
    { label: "Invoices", path: "/payments", icon: CreditCard },
    { label: "My Profile", path: "/profile", icon: UserRound }
  ];

  const handleChange = (event) => {
    const { name, value } = event.target;

    setMeasurements((previous) => ({
      ...previous,
      [name]: value
    }));

    setSaved(false);
  };

  // Save measurements to backend
  const handleSubmit = async (event) => {
    event.preventDefault();

    const customerId = localStorage.getItem("customerId");

    if (!customerId) {
      alert("Please login first.");
      return;
    }

    setLoading(true);
    setSaved(false);

    try {
      const response = await fetch(
        `https://boutique-management-system-production-15d8f0bd.up.railway.app/api/measurements/${customerId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(measurements)
        }
      );

      if (!response.ok) {
        throw new Error("Failed to save measurements");
      }

      await response.json();
      setSaved(true);

    } catch (error) {
      console.error("Measurements Save Error:", error);
      alert("Unable to save measurements. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const upperBody = [
    { label: "Bust", name: "bust", placeholder: "Enter bust measurement" },
    { label: "Waist", name: "waist", placeholder: "Enter waist measurement" },
    { label: "Hip", name: "hip", placeholder: "Enter hip measurement" },
    { label: "Shoulder", name: "shoulder", placeholder: "Enter shoulder measurement" },
    { label: "Armhole", name: "armhole", placeholder: "Enter armhole measurement" },
    { label: "Sleeve Length", name: "sleeveLength", placeholder: "Enter sleeve length" }
  ];

  const outfitMeasurements = [
    { label: "Blouse Length", name: "blouseLength", placeholder: "Enter blouse length" },
    { label: "Kurti Length", name: "kurtiLength", placeholder: "Enter kurti length" },
    { label: "Pant Length", name: "pantLength", placeholder: "Enter pant length" },
    { label: "Inseam", name: "inseam", placeholder: "Enter inseam measurement" }
  ];

  const renderFields = (fields) => (
    <div className="measurement-fields">
      {fields.map((field) => (
        <div className="measurement-field" key={field.name}>
          <label htmlFor={field.name}>{field.label}</label>

          <div className="measurement-input-wrapper">
            <input
              id={field.name}
              type="number"
              min="0"
              step="0.1"
              name={field.name}
              value={measurements[field.name]}
              onChange={handleChange}
              placeholder={field.placeholder}
            />
            <span>cm</span>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="measurements-page">

      {/* Navbar */}
      <nav className="measurements-navbar">

        <Link to="/" className="measurements-logo">
          <Scissors size={25} />
          <span>STITCH & STYLE</span>
        </Link>

        <div className="measurements-nav-links">
          {navLinks.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={
                  location.pathname === item.path
                    ? "measurements-active-link"
                    : ""
                }
              >
                <Icon size={14} />
                {item.label}
              </Link>
            );
          })}
        </div>

        <Link to="/login" className="measurements-logout-btn">
          Logout <LogOut size={15} />
        </Link>

      </nav>

      {/* Page Introduction */}
      <section className="measurements-intro">

        <p className="measurements-eyebrow">
          <Sparkles size={15} />
          YOUR PERFECT FIT STARTS HERE
        </p>

        <h1>
          Your Body
          <br />
          <span>Measurements</span>
        </h1>

        <p>
          Every body is unique. Share your measurements with us
          so we can create outfits that fit you perfectly.
        </p>

      </section>

      {/* Measurement Form */}
      <section className="measurements-content">

        <div className="measurements-heading">
          <p className="measurements-eyebrow">PERSONALISED FITTING</p>
          <h2>Enter Your Measurements</h2>
          <p>Please enter your measurements in centimetres.</p>
        </div>

        <form onSubmit={handleSubmit}>

          {/* Upper Body */}
          <div className="measurement-card">

            <div className="measurement-card-heading">
              <div className="measurement-icon">
                <UserRound size={22} />
              </div>

              <div>
                <h3>Upper Body Measurements</h3>
                <p>Enter your upper body measurements.</p>
              </div>
            </div>

            {renderFields(upperBody)}

          </div>

          {/* Outfit Measurements */}
          <div className="measurement-card">

            <div className="measurement-card-heading">
              <div className="measurement-icon">
                <Ruler size={22} />
              </div>

              <div>
                <h3>Outfit Measurements</h3>
                <p>Enter the required length measurements.</p>
              </div>
            </div>

            {renderFields(outfitMeasurements)}

          </div>

          {/* Additional Notes */}
          <div className="measurement-card">

            <div className="measurement-card-heading">
              <div className="measurement-icon">
                <Scissors size={22} />
              </div>

              <div>
                <h3>Additional Information</h3>
                <p>Share any special fitting instructions.</p>
              </div>
            </div>

            <div className="measurement-field">
              <label htmlFor="notes">Special Instructions</label>

              <textarea
                id="notes"
                name="notes"
                value={measurements.notes}
                onChange={handleChange}
                placeholder="Write any additional measurement or fitting instructions..."
                rows="4"
              />
            </div>

          </div>

          <div className="measurement-submit-area">

            {saved && (
              <p className="measurement-success">
                Your measurements have been submitted successfully!
              </p>
            )}

            <button
              type="submit"
              className="measurement-save-btn"
              disabled={loading}
            >
              <Save size={17} />
              {loading ? "Saving..." : "Save Measurements"}
            </button>

          </div>

        </form>

      </section>

      {/* Footer */}
      <footer className="measurements-footer">
        <h3>STITCH & STYLE</h3>
        <p>Every stitch tells a story.</p>
        <span>© 2026 Stitch & Style. All Rights Reserved.</span>
      </footer>

    </div>
  );
}

export default Measurements;
