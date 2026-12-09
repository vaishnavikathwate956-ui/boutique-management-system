
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Scissors,
  Eye,
  EyeOff,
  ArrowRight
} from "lucide-react";

import "./DesignerLogin.css";

function DesignerLogin() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (event) => {
    event.preventDefault();
    navigate("/designer/dashboard");
  };

  return (
    <div className="designer-auth-page">

      <div className="designer-auth-card">

        <Link to="/" className="designer-auth-logo">
          <Scissors size={29} />
          <span>THE BOUTIQUE STUDIO</span>
        </Link>

        <div className="designer-auth-heading">
          <span className="designer-auth-eyebrow">
            DESIGNER PORTAL
          </span>

          <h1>Welcome Back!</h1>

          <p>
            Login to manage your assigned design requests.
          </p>
        </div>

        <form onSubmit={handleLogin}>

          <div className="designer-form-group">
            <label htmlFor="designer-email">Email Address</label>

            <input
              type="email"
              id="designer-email"
              placeholder="Enter your email address"
              required
            />
          </div>

          <div className="designer-form-group">
            <label htmlFor="designer-password">Password</label>

            <div className="designer-password-field">
              <input
                type={showPassword ? "text" : "password"}
                id="designer-password"
                placeholder="Enter your password"
                required
              />

              <button
                type="button"
                className="designer-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>
            </div>
          </div>

          <button type="submit" className="designer-login-btn">
            Login to Designer Panel
            <ArrowRight size={18} />
          </button>

        </form>

        <div className="designer-auth-footer">
          <Link to="/">Back to Home</Link>
        </div>

      </div>

      <p className="designer-auth-copyright">
        © 2026 THE BOUTIQUE STUDIO. All rights reserved.
      </p>

    </div>
  );
}

export default DesignerLogin;
