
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
  Save,
  Upload,
  ImagePlus,
  X
} from "lucide-react";

import { Link, useLocation } from "react-router-dom";
import "./DesignPreferences.css";

const API_URL = "https://boutique-management-system-production-15d8f0bd.up.railway.app/api/design-preferences";

function DesignPreferences() {
  const location = useLocation();

  const [preferences, setPreferences] = useState({
    outfit: "",
    neckline: "",
    sleeves: "",
    fabric: "",
    color: "",
    fit: "",
    instructions: "",
    referenceImage: null
  });

  const [previewImage, setPreviewImage] = useState("");
  const [savedImageData, setSavedImageData] = useState("");
  const [savedImageName, setSavedImageName] = useState("");
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const customerId = localStorage.getItem("customerId");

  useEffect(() => {
    let imageUrl = "";

    const loadPreferences = async () => {
      if (!customerId) {
        setError("Customer login information was not found. Please log out and log in again.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`${API_URL}/${customerId}`);

        if (response.status === 404) {
          // This customer has not saved preferences yet.
          setLoading(false);
          return;
        }

        if (!response.ok) {
          throw new Error("Unable to load your design preferences.");
        }

        const data = await response.json();

        setPreferences({
          outfit: data.outfit || "",
          neckline: data.neckline || "",
          sleeves: data.sleeves || "",
          fabric: data.fabric || "",
          color: data.color || "",
          fit: data.fit || "",
          instructions: data.instructions || "",
          referenceImage: null
        });

        if (data.referenceImage) {
          setSavedImageData(data.referenceImage);
          setSavedImageName(data.referenceImageName || "");
          setPreviewImage(data.referenceImage);
        }

      } catch (err) {
        setError(err.message || "Unable to connect to the server.");
      } finally {
        setLoading(false);
      }
    };

    loadPreferences();

    return () => {
      if (imageUrl) {
        URL.revokeObjectURL(imageUrl);
      }
    };
  }, [customerId]);

  const navLinks = [
    { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { label: "Services", path: "/services", icon: Scissors },
    { label: "Measurements", path: "/measurements", icon: Ruler },
    { label: "Design", path: "/design-preferences", icon: Palette },
    { label: "My Orders", path: "/orders", icon: ShoppingBag },
    { label: "Invoices", path: "/payments", icon: CreditCard },
    { label: "My Profile", path: "/profile", icon: UserRound }
  ];

  const colors = [
    { name: "Burgundy", value: "#702f38" },
    { name: "Rose Pink", value: "#d99a9c" },
    { name: "Peach", value: "#efb99f" },
    { name: "Black", value: "#252525" },
    { name: "Navy Blue", value: "#263c63" },
    { name: "Lavender", value: "#b6a0cf" },
    { name: "Emerald", value: "#26765c" },
    { name: "Cream", value: "#f1e4c8" }
  ];

  const handleChange = (event) => {
    const { name, value } = event.target;

    setPreferences((previous) => ({
      ...previous,
      [name]: value
    }));

    setSaved(false);
    setError("");
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please upload a valid image file.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Please upload an image smaller than 5 MB.");
      event.target.value = "";
      return;
    }

    const imageUrl = URL.createObjectURL(file);

    setPreferences((previous) => ({
      ...previous,
      referenceImage: file
    }));

    setPreviewImage(imageUrl);
    setSavedImageData("");
    setSavedImageName(file.name);
    setSaved(false);
    setError("");
  };

  const handleRemoveImage = () => {
    if (previewImage && previewImage.startsWith("blob:")) {
      URL.revokeObjectURL(previewImage);
    }

    setPreviewImage("");
    setSavedImageData("");
    setSavedImageName("");

    setPreferences((previous) => ({
      ...previous,
      referenceImage: null
    }));

    const fileInput = document.getElementById("referenceImage");

    if (fileInput) {
      fileInput.value = "";
    }

    setSaved(false);
  };

  const convertImageToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error("Unable to read the selected image."));

      reader.readAsDataURL(file);
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!customerId) {
      setError("Customer login information was not found. Please log out and log in again.");
      return;
    }

    setSaving(true);
    setError("");
    setSaved(false);

    try {
      let imageData = savedImageData;

      if (preferences.referenceImage instanceof File) {
        imageData = await convertImageToBase64(preferences.referenceImage);
      }

      const requestData = {
        outfit: preferences.outfit,
        neckline: preferences.neckline,
        sleeves: preferences.sleeves,
        fabric: preferences.fabric,
        color: preferences.color,
        fit: preferences.fit,
        instructions: preferences.instructions,
        referenceImage: imageData || null,
        referenceImageName: savedImageName || null
      };

      const response = await fetch(`${API_URL}/${customerId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(requestData)
      });

      if (!response.ok) {
        const responseText = await response.text();
        throw new Error(
          responseText || `Unable to save preferences. Server error: ${response.status}`
        );
      }

      const result = await response.json();

      setSavedImageData(result.referenceImage || "");
      setSavedImageName(result.referenceImageName || "");

      setPreferences((previous) => ({
        ...previous,
        referenceImage: null
      }));

      setSaved(true);

    } catch (err) {
      setError(err.message || "Something went wrong while saving your preferences.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="design-page">

      <nav className="design-navbar">
        <Link to="/" className="design-logo">
          <Scissors size={25} />
          <span>STITCH & STYLE</span>
        </Link>

        <div className="design-nav-links">
          {navLinks.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={
                  location.pathname === item.path
                    ? "design-active-link"
                    : ""
                }
              >
                <Icon size={14} />
                {item.label}
              </Link>
            );
          })}
        </div>

        <Link to="/login" className="design-logout-btn">
          Logout <LogOut size={15} />
        </Link>
      </nav>

      <section className="design-intro">
        <p className="design-eyebrow">
          <Sparkles size={15} />
          CREATE YOUR OWN STYLE
        </p>

        <h1>
          Your Style,<br />
          <span>Your Design</span>
        </h1>

        <p>
          Tell us about your fashion preferences and let us
          create something beautiful just for you.
        </p>
      </section>

      <section className="design-content">
        <div className="design-heading">
          <p className="design-eyebrow">PERSONALISED DESIGN</p>
          <h2>Choose Your Design Preferences</h2>
          <p>Customise your outfit according to your taste.</p>
        </div>

        {loading ? (
          <p>Loading your saved design preferences...</p>
        ) : (
          <form onSubmit={handleSubmit}>

            <div className="design-card">
              <div className="design-card-heading">
                <div className="design-icon">
                  <Scissors size={22} />
                </div>
                <div>
                  <h3>Outfit Details</h3>
                  <p>Choose the type of outfit you prefer.</p>
                </div>
              </div>

              <div className="design-fields">
                <div className="design-field">
                  <label htmlFor="outfit">Outfit Type</label>
                  <select
                    id="outfit"
                    name="outfit"
                    value={preferences.outfit}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select outfit type</option>
                    <option value="Blouse">Blouse</option>
                    <option value="Kurti">Kurti</option>
                    <option value="Dress">Dress</option>
                    <option value="Lehenga">Lehenga</option>
                    <option value="Salwar Suit">Salwar Suit</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="design-field">
                  <label htmlFor="fit">Preferred Fit</label>
                  <select
                    id="fit"
                    name="fit"
                    value={preferences.fit}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select preferred fit</option>
                    <option value="Regular Fit">Regular Fit</option>
                    <option value="Slim Fit">Slim Fit</option>
                    <option value="Loose Fit">Loose Fit</option>
                    <option value="Comfort Fit">Comfort Fit</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="design-card">
              <div className="design-card-heading">
                <div className="design-icon">
                  <Palette size={22} />
                </div>
                <div>
                  <h3>Design Style</h3>
                  <p>Select your favourite neckline and sleeve design.</p>
                </div>
              </div>

              <div className="design-fields">
                <div className="design-field">
                  <label htmlFor="neckline">Neckline Style</label>
                  <select
                    id="neckline"
                    name="neckline"
                    value={preferences.neckline}
                    onChange={handleChange}
                  >
                    <option value="">Select neckline</option>
                    <option value="Round Neck">Round Neck</option>
                    <option value="V Neck">V Neck</option>
                    <option value="Square Neck">Square Neck</option>
                    <option value="Boat Neck">Boat Neck</option>
                    <option value="Sweetheart Neck">Sweetheart Neck</option>
                    <option value="Collar Neck">Collar Neck</option>
                  </select>
                </div>

                <div className="design-field">
                  <label htmlFor="sleeves">Sleeve Style</label>
                  <select
                    id="sleeves"
                    name="sleeves"
                    value={preferences.sleeves}
                    onChange={handleChange}
                  >
                    <option value="">Select sleeve style</option>
                    <option value="Sleeveless">Sleeveless</option>
                    <option value="Short Sleeves">Short Sleeves</option>
                    <option value="Half Sleeves">Half Sleeves</option>
                    <option value="Three Quarter Sleeves">Three Quarter Sleeves</option>
                    <option value="Full Sleeves">Full Sleeves</option>
                    <option value="Puff Sleeves">Puff Sleeves</option>
                  </select>
                </div>

                <div className="design-field">
                  <label htmlFor="fabric">Preferred Fabric</label>
                  <select
                    id="fabric"
                    name="fabric"
                    value={preferences.fabric}
                    onChange={handleChange}
                  >
                    <option value="">Select fabric</option>
                    <option value="Cotton">Cotton</option>
                    <option value="Silk">Silk</option>
                    <option value="Georgette">Georgette</option>
                    <option value="Chiffon">Chiffon</option>
                    <option value="Velvet">Velvet</option>
                    <option value="Linen">Linen</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="design-card">
              <div className="design-card-heading">
                <div className="design-icon">
                  <Sparkles size={22} />
                </div>
                <div>
                  <h3>Favourite Colour</h3>
                  <p>Choose the colour you would love for your outfit.</p>
                </div>
              </div>

              <div className="design-colors">
                {colors.map((color) => (
                  <button
                    type="button"
                    key={color.name}
                    className={
                      preferences.color === color.name
                        ? "design-color-option selected-color"
                        : "design-color-option"
                    }
                    onClick={() => {
                      setPreferences((previous) => ({
                        ...previous,
                        color: color.name
                      }));
                      setSaved(false);
                    }}
                  >
                    <span
                      className="design-color-circle"
                      style={{ backgroundColor: color.value }}
                    />
                    {color.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="design-card">
              <div className="design-card-heading">
                <div className="design-icon">
                  <ImagePlus size={22} />
                </div>
                <div>
                  <h3>Upload Reference Design</h3>
                  <p>Upload a photo of the design you want us to create.</p>
                </div>
              </div>

              <div className="design-upload-area">
                <label
                  htmlFor="referenceImage"
                  className="design-upload-box"
                >
                  <span className="design-upload-icon">
                    <Upload size={28} />
                  </span>
                  <strong>Choose a Design Photo</strong>
                  <span>Click here to upload your reference image</span>
                  <small>JPG, JPEG, PNG or WEBP · Maximum size 5 MB</small>
                </label>

                <input
                  id="referenceImage"
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  onChange={handleImageUpload}
                  hidden
                />

                {previewImage && (
                  <div className="design-image-preview">
                    <img
                      src={previewImage}
                      alt="Uploaded reference design"
                    />

                    <div className="design-image-details">
                      <span>
                        {preferences.referenceImage?.name || savedImageName}
                      </span>

                      <button
                        type="button"
                        onClick={handleRemoveImage}
                      >
                        <X size={14} />
                        Remove Photo
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="design-card">
              <div className="design-card-heading">
                <div className="design-icon">
                  <UserRound size={22} />
                </div>
                <div>
                  <h3>Additional Instructions</h3>
                  <p>Tell us anything special about your design.</p>
                </div>
              </div>

              <div className="design-field">
                <label htmlFor="instructions">Special Instructions</label>
                <textarea
                  id="instructions"
                  name="instructions"
                  value={preferences.instructions}
                  onChange={handleChange}
                  placeholder="Describe your preferred design, patterns, embroidery or any other details..."
                  rows="5"
                />
              </div>
            </div>

            <div className="design-submit-area">
              {saved && (
                <p className="design-success">
                  Your design preferences have been saved successfully!
                </p>
              )}

              {error && (
                <p role="alert" style={{ color: "#b42318", marginBottom: "15px" }}>
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="design-save-btn"
                disabled={saving}
              >
                <Save size={17} />
                {saving ? "Saving..." : "Save Preferences"}
              </button>
            </div>

          </form>
        )}
      </section>

      <footer className="design-footer">
        <h3>STITCH & STYLE</h3>
        <p>Every stitch tells a story.</p>
        <span>© 2026 Stitch & Style. All Rights Reserved.</span>
      </footer>

    </div>
  );
}

export default DesignPreferences;
