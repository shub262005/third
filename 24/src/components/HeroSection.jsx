import "./HeroSection.css";

function HeroSection() {
  return (
    <section className="hero" id="hero-section">
      <div className="hero-bg">
        <img src="/images/hero.png" alt="Blog hero banner" className="hero-bg-img" />
        <div className="hero-overlay"></div>
      </div>
      <div className="hero-content">
        <span className="hero-badge">✦ Featured Blog</span>
        <h1 className="hero-title">
          Discover the <span className="gradient-text">Future</span> of Technology
        </h1>
        <p className="hero-subtitle">
          Insights, tutorials, and deep-dives into web development, AI, cloud computing, and the latest in tech innovation.
        </p>
        <div className="hero-stats">
          <div className="stat-item">
            <span className="stat-number">200+</span>
            <span className="stat-label">Articles</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-number">50K+</span>
            <span className="stat-label">Readers</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-number">15+</span>
            <span className="stat-label">Authors</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
