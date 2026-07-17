import { Link } from "react-router";

const trustPoints = [
  "Transparent package pricing",
  "Approval before extra repairs",
  "Trained multi-brand mechanics",
  "Digital booking confirmation",
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">Reliable multi-brand car service</span>
            <h1>Know the service. Know the price. Book with confidence.</h1>
            <p>
              Explore clear service packages, understand the estimated cost and
              reserve a convenient garage slot before your visit.
            </p>

            <div className="hero-actions">
              <Link className="button" to="/book-service">
                Book a Service
              </Link>
              <Link className="button button-secondary" to="/packages">
                View Packages
              </Link>
            </div>

            <div className="trust-list">
              {trustPoints.map((point) => (
                <span key={point}>✓ {point}</span>
              ))}
            </div>
          </div>

          <div className="hero-panel" aria-label="Garage service overview">
            <span className="hero-panel-label">First-Visit Confidence</span>
            <h2>No hidden surprises</h2>
            <p>See inclusions, estimated duration and pricing before booking.</p>
            <div className="metric-grid">
              <div>
                <strong>100%</strong>
                <span>Price visibility</span>
              </div>
              <div>
                <strong>3 steps</strong>
                <span>Simple booking</span>
              </div>
              <div>
                <strong>Multi-brand</strong>
                <span>Vehicle support</span>
              </div>
              <div>
                <strong>Digital</strong>
                <span>Status updates</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Phase 1 foundation</span>
            <h2>The website structure is ready</h2>
            <p>
              Services, packages, booking, tracking, trust and contact pages are
              connected through React Router.
            </p>
          </div>

          <div className="card-grid">
            <article className="card">
              <span className="card-number">01</span>
              <h3>Explore services</h3>
              <p>Customers can understand what the garage offers.</p>
            </article>
            <article className="card">
              <span className="card-number">02</span>
              <h3>Compare packages</h3>
              <p>Customers can compare inclusions, duration and estimated price.</p>
            </article>
            <article className="card">
              <span className="card-number">03</span>
              <h3>Book a slot</h3>
              <p>The booking workflow will be developed in a later phase.</p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
