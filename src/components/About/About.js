import "./About.css";

const About = () => {
  return (
    <div className="about">
      <div className="about-hero">
        <div className="container">
          <h1>Our Story</h1>
          <p>Pure New Zealand Manuka Honey, responsibly sourced and carefully crafted</p>
        </div>
      </div>

      <div className="about-content">
        <div className="container">
          <div className="story-section">
            <div className="story-text">
              <h2>From Our Land to Your Home</h2>
              <p>
                Founded in the pristine landscapes of New Zealand, our company began with a simple mission:
                to share the remarkable benefits of authentic Manuka honey with the world. For generations,
                our family has harvested honey from the unique Manuka bush (Leptospermum scoparium) that grows
                wild across New Zealand's untouched regions.
              </p>
              <p>
                Today, we continue this tradition with the same commitment to quality, sustainability, and
                authenticity that guided our founders. Each jar of our honey is traceable back to the specific
                region where it was harvested, ensuring you receive a product of unparalleled purity and potency.
              </p>
            </div>
            <div className="story-image">
              <img src="/images/sim1.png" alt="New Zealand landscape" />
            </div>
          </div>

          <div className="values-section">
            <h2>Our Values</h2>
            <div className="values-grid">
              <div className="value-item">
                <div className="value-icon">🌿</div>
                <h3>Sustainability</h3>
                <p>We practice ethical beekeeping that protects our bees and preserves New Zealand's natural environment.</p>
              </div>
              <div className="value-item">
                <div className="value-icon">✔️</div>
                <h3>Quality</h3>
                <p>Every batch is rigorously tested to ensure it meets our strict standards and certified UMF™ ratings.</p>
              </div>
              <div className="value-item">
                <div className="value-icon">🤝</div>
                <h3>Transparency</h3>
                <p>We provide complete traceability from hive to home, so you know exactly what you're getting.</p>
              </div>
            </div>
          </div>

          <div className="certifications-section">
            <h2>Our Certifications</h2>
            <div className="certifications">
              <div className="certification">
                <img src="/images/sim2.png" alt="UMF Certified" />
                <p>UMF Certified</p>
              </div>
              <div className="certification">
                <img src="/images/cart1.png" alt="Organic Certified" />
                <p>Organic Certified</p>
              </div>
              <div className="certification">
                <img src="/images/cart2.png" alt="Made in New Zealand" />
                <p>Made in New Zealand</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;