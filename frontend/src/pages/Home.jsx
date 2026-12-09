
import { Scissors, ArrowRight, Menu, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="website">

      <nav className="navbar">
        <div className="logo">
          <Scissors size={25} />
          <span>STITCH & STYLE</span>
        </div>

        <div className="nav-login-options">
        <Link to="/select-role" className="login-btn">
        Login <ArrowRight size={16} />
       </Link>
       </div>

        <Menu className="mobile-menu" />
      </nav>

      <section className="hero" id="home">

        <div className="hero-content">
          <p className="eyebrow">
            <Sparkles size={15} />
            YOUR STYLE, OUR CRAFT
          </p>

          <h1>
            Crafted With Love,
            <br />
            <span>Stitched For You.</span>
          </h1>

          <p className="hero-description">
            Discover the beauty of custom tailoring.
            Your measurements, your designs, your style.
          </p>

          <div className="hero-buttons">
            <Link to="/login" className="hero-button">
              Explore Services
            </Link>

            <Link to="/login" className="secondary-btn">
              Book Your Stitching
            </Link>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1000"
            alt="Fashion boutique collection"
          />

          <div className="image-label">
            <span>✦</span>
            Made Just For You
          </div>
        </div>

      </section>

      <section className="services" id="services">
        <p className="eyebrow">WHAT WE OFFER</p>
        <h2>Our Stitching Services</h2>

        <div className="service-grid">

          <div className="service-card">
            <h3>Blouse Stitching</h3>
            <p>Beautiful custom blouse designs.</p>
          </div>

          <div className="service-card">
            <h3>Kurti Stitching</h3>
            <p>Perfect fits for everyday elegance.</p>
          </div>

          <div className="service-card">
            <h3>Dress Stitching</h3>
            <p>Designed according to your style.</p>
          </div>

        </div>
      </section>

      <footer id="contact">
        <h3>STITCH & STYLE</h3>
        <p>Every stitch tells a story.</p>
      </footer>

    </div>
  );
}

export default Home;
