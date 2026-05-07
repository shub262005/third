import "./Newsletter.css";

function Newsletter() {
  return (
    <section className="newsletter" id="newsletter-section">
      <div className="newsletter-glow"></div>
      <div className="newsletter-content">
        <h2 className="newsletter-title">Stay in the Loop</h2>
        <p className="newsletter-text">
          Get the latest articles, tutorials, and tech insights delivered straight to your inbox. No spam, unsubscribe anytime.
        </p>
        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            placeholder="Enter your email"
            className="newsletter-input"
            id="newsletter-email"
          />
          <button type="submit" className="newsletter-btn" id="newsletter-submit">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}

export default Newsletter;
