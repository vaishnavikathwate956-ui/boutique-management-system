
import {
  Scissors,
  ArrowRight,
  UserRound,
  Sparkles,
  Ruler,
  Palette,
  LayoutDashboard,
  ShoppingBag,
  CreditCard,
  LogOut
} from "lucide-react";

import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Services.css";

function Services() {
  const location = useLocation();

  const [services, setServices] = useState([]);

  // Fetch services from Spring Boot backend
  useEffect(() => {
    fetch("https://boutique-management-system-production-15d8f0bd.up.railway.app/api/services")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch services");
        }
        return response.json();
      })
      .then((data) => {
        setServices(data);
      })
      .catch((error) => {
        console.error("Services API Error:", error);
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

  return (
    <div className="services-page">

      {/* Navbar */}
      <nav className="services-navbar">

        <Link to="/" className="services-logo">
          <Scissors size={25} />
          <span>STITCH & STYLE</span>
        </Link>

        <div className="services-nav-links">
          {navLinks.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={
                  location.pathname === item.path
                    ? "services-active-link"
                    : ""
                }
              >
                <Icon size={14} />
                {item.label}
              </Link>
            );
          })}
        </div>

        <Link to="/login" className="services-logout-btn">
          Logout <LogOut size={15} />
        </Link>

      </nav>

      {/* Introduction */}
      <section className="services-intro">

        <div className="services-intro-content">
          <p className="services-eyebrow">
            <Sparkles size={15} />
            CRAFTED WITH LOVE
          </p>

          <h1>
            Explore Our
            <br />
            <span>Stitching Services</span>
          </h1>

          <p className="services-intro-description">
            From everyday elegance to special occasion outfits,
            discover personalised stitching services designed
            to match your style and personality.
          </p>

          <a href="#our-services" className="services-explore-btn">
            Explore Services <ArrowRight size={16} />
          </a>
        </div>

        <div className="services-intro-decoration">
          <Scissors size={100} strokeWidth={0.7} />
        </div>

      </section>

      {/* Services Collection */}
      <section className="services-list" id="our-services">

        <div className="services-heading">
          <p className="services-eyebrow">OUR COLLECTION</p>
          <h2>What Would You Like Us To Create?</h2>
          <p>Choose a service and start creating your perfect outfit.</p>
        </div>

        <div className="services-grid">

          {services.map((service, index) => (
            <div className="service-item" key={service.id}>

              <div className="service-image">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                />
                <span>0{index + 1}</span>
              </div>

              <div className="service-info">
                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <Link
  to="/place-order"
  state={{ service }}
  className="service-details-btn"
>
  Place Order <ArrowRight size={15} />
</Link>
              </div>

            </div>
          ))}

        </div>

      </section>

      {/* Why Choose Us */}
      <section className="services-benefits">

        <div className="services-heading">
          <p className="services-eyebrow">THE STITCH & STYLE PROMISE</p>
          <h2>Made With Care, Designed For You.</h2>
          <p>We bring your fashion ideas to life with care and creativity.</p>
        </div>

        <div className="benefits-grid">

          <div className="benefit-item">
            <Scissors size={32} />
            <h3>Perfect Stitching</h3>
            <p>Every outfit is crafted with attention to detail.</p>
          </div>

          <div className="benefit-item">
            <Sparkles size={32} />
            <h3>Unique Designs</h3>
            <p>Personalised styles that reflect your personality.</p>
          </div>

          <div className="benefit-item">
            <UserRound size={32} />
            <h3>Custom Fitting</h3>
            <p>Outfits tailored according to your measurements.</p>
          </div>

        </div>

      </section>

      {/* Footer */}
      <footer className="services-footer">
        <h3>STITCH & STYLE</h3>
        <p>Every stitch tells a story.</p>
        <span>© 2026 Stitch & Style. All Rights Reserved.</span>
      </footer>

    </div>
  );
}

export default Services;
