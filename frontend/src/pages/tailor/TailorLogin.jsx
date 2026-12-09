
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Scissors,
  ArrowRight,
  Eye,
  EyeOff
} from "lucide-react";
import "./TailorLogin.css";

function TailorLogin() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (event) => {
    event.preventDefault();
    setError("");

    try {
      setLoading(true);

      const response = await fetch(
        "https://boutique-management-system-production-15d8f0bd.up.railway.app/api/tailors/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: email.trim().toLowerCase(),
            password
          })
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          typeof result === "string"
            ? result
            : "Invalid email or password."
        );
      }

      localStorage.setItem("tailorId", result.id);
      localStorage.setItem("tailorName", result.name);
      localStorage.setItem("tailorEmail", result.email);

      navigate("/tailor/dashboard");

    } catch (err) {
      setError(
        err.message || "Unable to connect to the server."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="tailor-auth-page">
      <div className="tailor-auth-card">

        <div className="tailor-auth-logo">
          <Scissors size={30} />
          <h2>THE BOUTIQUE STUDIO</h2>
        </div>

        <p className="tailor-auth-subtitle">
          TAILOR PORTAL
        </p>

        <h1>Welcome Back</h1>

        <p className="tailor-auth-description">
          Sign in to view your assigned orders,
          customer measurements and stitching requirements.
        </p>

        <form onSubmit={handleLogin}>

          <label>Tailor Email</label>
          <input
            type="email"
            placeholder="Enter your tailor email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>

          <div className="tailor-password-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="button"
              className="tailor-eye-button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOff size={19} />
              ) : (
                <Eye size={19} />
              )}
            </button>
          </div>

          {error && (
            <p style={{ color: "red", marginTop: "10px" }}>
              {error}
            </p>
          )}

          <button
            type="submit"
            className="tailor-auth-button"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login as Tailor"}
            {!loading && <ArrowRight size={18} />}
          </button>

        </form>

        <Link to="/" className="tailor-back-home">
          Back to Home
        </Link>

      </div>
    </div>
  );
}

export default TailorLogin;
