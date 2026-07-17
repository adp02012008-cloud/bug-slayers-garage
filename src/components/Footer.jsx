import { Link } from "react-router";
import { externalLinks } from "../config/externalLinks.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <section>
          <h3>Bug Slayers Garage</h3>
          <p>
            Transparent packages, dependable repairs and convenient online
            service booking for first-time and returning customers.
          </p>
        </section>

        <section>
          <h4>Quick Links</h4>
          <Link to="/services">Services</Link>
          <Link to="/packages">Packages</Link>
          <Link to="/book-service">Book Service</Link>
          <Link to="/track-booking">Track Booking</Link>
        </section>

        <section>
          <h4>Connect</h4>
          <a href={externalLinks.googleMaps} target="_blank" rel="noreferrer">
            Garage Location
          </a>
          <a href={externalLinks.whatsapp} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          <a href={externalLinks.instagram} target="_blank" rel="noreferrer">
            Instagram
          </a>
        </section>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Bug Slayers Garage</span>
        <span>Transparent service. Confident booking.</span>
      </div>
    </footer>
  );
}
