
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  User,
  Camera,
  Scissors,
  LayoutDashboard,
  Ruler,
  Palette,
  ShoppingBag,
  CreditCard,
  UserCircle,
  Save,
  LogOut
} from "lucide-react";
import "./Profile.css";

function Profile() {
  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    gender: "",
    address: "",
    city: "",
    state: "",
    pincode: ""
  });

  const [profileImage, setProfileImage] = useState("");
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const customerId = localStorage.getItem("customerId");

  // Load customer profile from database
  useEffect(() => {
    const fetchProfile = async () => {
      if (!customerId) {
        setError("Please login first to view your profile.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          `https://boutique-management-system-production-15d8f0bd.up.railway.app/api/customers/${customerId}`
        );

        if (!response.ok) {
          throw new Error("Unable to load profile.");
        }

        const data = await response.json();

        setProfile({
          firstName: data.firstName || "",
          lastName: data.lastName || "",
          email: data.email || "",
          phone: data.phone || "",
          dateOfBirth: data.dateOfBirth || "",
          gender: data.gender || "",
          address: data.address || "",
          city: data.city || "",
          state: data.state || "",
          pincode: data.pincode || ""
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [customerId]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value
    }));

    setSaved(false);
  };

  // Profile photo preview
  const handleImageUpload = (event) => {
    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please upload a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size should not exceed 5 MB.");
      return;
    }

    setProfileImage(URL.createObjectURL(file));
  };

  // Save profile to MySQL
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!customerId) {
      setError("Please login first.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setSaved(false);

      const response = await fetch(
        `https://boutique-management-system-production-15d8f0bd.up.railway.app/api/customers/${customerId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(profile)
        }
      );

      if (!response.ok) {
        throw new Error("Unable to save profile.");
      }

      const updatedProfile = await response.json();

      setProfile((previous) => ({
        ...previous,
        ...updatedProfile
      }));

      setSaved(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="profile-page">
        <div className="profile-content">
          Loading your profile...
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">

      {/* Navbar */}
      <header className="profile-navbar">

        <Link to="/" className="profile-logo">
          <Scissors size={27} />
          <span>
            STITCH & STYLE
            <small>BOUTIQUE MANAGEMENT</small>
          </span>
        </Link>

        <nav className="profile-nav-links">
          <Link to="/dashboard"><LayoutDashboard size={15} /> Dashboard</Link>
          <Link to="/services"><Scissors size={15} /> Services</Link>
          <Link to="/measurements"><Ruler size={15} /> Measurements</Link>
          <Link to="/design-preferences"><Palette size={15} /> Designs</Link>
          <Link to="/orders"><ShoppingBag size={15} /> Orders</Link>
          <Link to="/payments"><CreditCard size={15} /> Payments</Link>
          <Link to="/profile" className="profile-active-link">
            <UserCircle size={15} /> Profile
          </Link>
        </nav>

        <Link to="/login" className="profile-logout-btn">
          <LogOut size={15} /> Logout
        </Link>

      </header>

      {/* Hero Section */}
      <section className="profile-hero">

        <div>
          <p className="profile-eyebrow">YOUR ACCOUNT</p>
          <h1>My Profile</h1>
          <p>Manage your personal information and account details.</p>
        </div>

        <div className="profile-hero-icon">
          <User size={45} />
        </div>

      </section>

      {/* Profile Content */}
      <main className="profile-content">

        {error && (
          <p className="profile-error-message">{error}</p>
        )}

        <form onSubmit={handleSubmit}>

          {/* Profile Photo Card */}
          <div className="profile-card">

            <div className="profile-section-heading">
              <h2>Profile Photo</h2>
              <p>Personalize your boutique account.</p>
            </div>

            <div className="profile-photo-area">

              <div className="profile-photo-preview">
                {profileImage ? (
                  <img src={profileImage} alt="Profile" />
                ) : (
                  <User size={50} />
                )}
              </div>

              <div className="profile-photo-actions">

                <label className="profile-upload-btn">
                  <Camera size={16} />
                  Change Photo

                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    hidden
                  />
                </label>

                <span>JPG, PNG or other image formats. Maximum 5 MB.</span>

              </div>

            </div>

          </div>

          {/* Personal Information */}
          <div className="profile-card">

            <div className="profile-section-heading">
              <h2>Personal Information</h2>
              <p>Update your personal details below.</p>
            </div>

            <div className="profile-form-grid">

              <div className="profile-field">
                <label>First Name</label>
                <input
                  type="text"
                  name="firstName"
                  value={profile.firstName}
                  onChange={handleChange}
                  placeholder="Enter first name"
                  required
                />
              </div>

              <div className="profile-field">
                <label>Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  value={profile.lastName}
                  onChange={handleChange}
                  placeholder="Enter last name"
                  required
                />
              </div>

              <div className="profile-field">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={profile.email}
                  readOnly
                />
              </div>

              <div className="profile-field">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={profile.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                />
              </div>

              <div className="profile-field">
                <label>Date of Birth</label>
                <input
                  type="date"
                  name="dateOfBirth"
                  value={profile.dateOfBirth}
                  onChange={handleChange}
                />
              </div>

              <div className="profile-field">
                <label>Gender</label>
                <select
                  name="gender"
                  value={profile.gender}
                  onChange={handleChange}
                >
                  <option value="">Select Gender</option>
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Other">Other</option>
                </select>
              </div>

            </div>

          </div>

          {/* Address Information */}
          <div className="profile-card">

            <div className="profile-section-heading">
              <h2>Address Information</h2>
              <p>Keep your address details up to date.</p>
            </div>

            <div className="profile-form-grid">

              <div className="profile-field profile-full-width">
                <label>Address</label>
                <textarea
                  name="address"
                  rows="3"
                  value={profile.address}
                  onChange={handleChange}
                  placeholder="Enter your full address"
                />
              </div>

              <div className="profile-field">
                <label>City</label>
                <input
                  type="text"
                  name="city"
                  value={profile.city}
                  onChange={handleChange}
                  placeholder="Enter city"
                />
              </div>

              <div className="profile-field">
                <label>State</label>
                <input
                  type="text"
                  name="state"
                  value={profile.state}
                  onChange={handleChange}
                  placeholder="Enter state"
                />
              </div>

              <div className="profile-field">
                <label>Pincode</label>
                <input
                  type="text"
                  name="pincode"
                  value={profile.pincode}
                  onChange={handleChange}
                  placeholder="Enter pincode"
                />
              </div>

            </div>

          </div>

          {/* Save Button */}
          <div className="profile-save-area">

            {saved && (
              <p className="profile-success-message">
                Profile updated successfully!
              </p>
            )}

            <button
              type="submit"
              className="profile-save-btn"
              disabled={saving}
            >
              <Save size={17} />
              {saving ? "Saving..." : "Save Changes"}
            </button>

          </div>

        </form>

      </main>

      {/* Footer */}
      <footer className="profile-footer">
        <p>© 2026 STITCH & STYLE. All rights reserved.</p>
        <p>Made with care for your perfect style.</p>
      </footer>

    </div>
  );
}

export default Profile;
