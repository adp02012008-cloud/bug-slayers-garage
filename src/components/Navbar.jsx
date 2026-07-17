import { useState } from "react";
import { Link, NavLink } from "react-router";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Packages", to: "/packages" },
  { label: "Track Booking", to: "/track-booking" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link className="brand" to="/" onClick={closeMenu}>
          <span className="brand-mark">BS</span>
          <span>
            <strong>Bug Slayers</strong>
            <small>Multi-Brand Garage</small>
          </span>
        </Link>

        <button
          type="button"
          className="menu-button"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          onClick={() => setMenuOpen((current) => !current)}
        >
          ☰
        </button>

        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={closeMenu}
              className={({ isActive }) => (isActive ? "active" : undefined)}
              end={item.to === "/"}
            >
              {item.label}
            </NavLink>
          ))}

          <Link className="button button-small" to="/book-service" onClick={closeMenu}>
            Book Service
          </Link>
        </nav>
      </div>
    </header>
  );
}
