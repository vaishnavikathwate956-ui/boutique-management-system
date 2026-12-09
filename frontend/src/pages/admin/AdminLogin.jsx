
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Scissors, ArrowRight, Eye, EyeOff } from "lucide-react";
import "./AdminLogin.css";

function AdminLogin() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (event) => {
    event.preventDefault();

    // Temporary frontend navigation.
    // Actual admin authentication will be connected with backend later.
   navigate("/admin/dashboard");
  };

  return (
    <div className="admin-auth-page">
      <div className="admin-auth-card">

        <div className="admin-auth-logo">
          <Scissors size={30} />
          <h2>THE BOUTIQUE STUDIO</h2>
        </div>

        <p className="admin-auth-subtitle">
          ADMIN PORTAL
        </p>

        <h1>Welcome Back</h1>

        <p className="admin-auth-description">
          Sign in to manage your boutique operations,
          orders and stitching services.
        </p>

        <form onSubmit={handleLogin}>

          <label>Admin Email</label>
          <input
            type="email"
            placeholder="Enter your admin email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>

          <div className="admin-password-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="button"
              className="admin-eye-button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
          </div>

          <button type="submit" className="admin-auth-button">
            Login as Admin
            <ArrowRight size={18} />
          </button>

        </form>

        <Link to="/" className="admin-back-home">
          Back to Home
        </Link>

      </div>
    </div>
  );
}

export default AdminLogin;
