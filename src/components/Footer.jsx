import { Link } from "react-router-dom";
import "../styles/home.scss";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      {/* ── Top section ── */}
      <div className="footer__top">

        {/* Brand column */}
        <div className="footer__brand">
          <Link to="/" className="footer__logo">TravelWithUs</Link>
          <p className="footer__tagline">
            Turning journeys into stories.<br />
            One destination at a time.
          </p>
        </div>

        {/* Quick links */}
        <div className="footer__col">
          <h4 className="footer__heading">Explore</h4>
          <ul className="footer__links">
            <li><Link to="/places">Places</Link></li>
            <li><Link to="/blogs">Blogs</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Regions */}
        <div className="footer__col">
          <h4 className="footer__heading">Regions</h4>
          <ul className="footer__links">
            <li><Link to="/places/india">India</Link></li>
            <li><Link to="/places/europe">Europe</Link></li>
            <li><Link to="/places/africa">Africa</Link></li>
          </ul>
        </div>

        {/* Contact & social */}
        <div className="footer__col">
          <h4 className="footer__heading">Connect</h4>
          <p className="footer__contact-text">hello@travelwithus.com</p>
          <div className="footer__social">
            {/* These are plain text icons — swap for real SVGs or FontAwesome if you add it later */}
            <a href="#" aria-label="Instagram" className="footer__social-link">📷 Instagram</a>
            <a href="#" aria-label="Twitter" className="footer__social-link">🐦 Twitter</a>
            <a href="#" aria-label="YouTube" className="footer__social-link">▶️ YouTube</a>
          </div>
        </div>

      </div>

      {/* ── Bottom bar ── */}
      <div className="footer__bottom">
        <p>© {year} TravelWithUs. All rights reserved.</p>
        <p className="footer__admin-hint">
          Are you the admin? <Link to="/admin">Sign in here</Link>
        </p>
      </div>
    </footer>
  );
}

export default Footer;