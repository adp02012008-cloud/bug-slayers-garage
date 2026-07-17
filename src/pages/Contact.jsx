import { externalLinks } from "../config/externalLinks.js";

export default function Contact() {
  return (
    <section className="section page-hero">
      <div className="container narrow">
        <span className="eyebrow">Contact</span>
        <h1>Speak with Bug Slayers Garage</h1>
        <p>Replace the sample external links with the garage's real information.</p>
        <div className="hero-actions">
          <a className="button" href={externalLinks.whatsapp} target="_blank" rel="noreferrer">
            Chat on WhatsApp
          </a>
          <a
            className="button button-secondary"
            href={externalLinks.googleMaps}
            target="_blank"
            rel="noreferrer"
          >
            Open Location
          </a>
        </div>
      </div>
    </section>
  );
}
