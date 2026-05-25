import { Link } from "react-router-dom";
import "../styles/nav.scss";

// ✅ Using <Link> instead of <a href="#">
//
// Why it matters:
//   <a href="/about">  → full page reload, React loses all state
//   <Link to="/about"> → React Router intercepts the click, swaps
//                        the component in-place, zero reload, instant
//
// The "Team" link from your original navbar has been changed to
// "Contact" since that's the actual page we're building.
// You can rename it back anytime.

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">TravelWithUs</Link>
      <ul className="nav-links">
        <li><Link to="/about">About</Link></li>
        <li><Link to="/places">Places</Link></li>
        <li><Link to="/blogs">Blogs</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
