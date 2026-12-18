import './AboutUsPage.css';

export default function AboutUsPage({ onNavigate }) {
  return (
    <section className="about-page">
      <div className="about-hero">
        <span className="about-badge">Our Story</span>
        <h1>Where Traditional Brushstrokes Meet Digital Creativity</h1>
        <p>
          Palette &amp; Pixel is an independent art marketplace connecting emerging painters,
          portrait artists, and digital creators directly with collectors worldwide.
        </p>
      </div>

      <div className="about-grid">
        <div className="about-card">
          <h3>For Collectors</h3>
          <p>
            Discover original studio pieces and museum-grade archival prints, preview
            custom framing options, and support independent artists directly.
          </p>
        </div>

        <div className="about-card">
          <h3>For Artists</h3>
          <p>
            Showcase your portfolio in a curated dark-gallery space, connect with art
            enthusiasts, and sell your physical or digital works with ease.
          </p>
        </div>

        <div className="about-card">
          <h3>Curated Quality</h3>
          <p>
            Every artwork featured on Palette &amp; Pixel is reviewed for originality,
            craftsmanship, and authentic artistic expression.
          </p>
        </div>
      </div>

      <div className="about-cta">
        <h2>Ready to explore the gallery?</h2>
        <div className="about-cta-buttons">
          <button className="primary-btn" onClick={() => onNavigate('explore')}>
            Explore Artworks
          </button>
          <button className="secondary-btn" onClick={() => onNavigate('artists')}>
            Meet the Artists
          </button>
        </div>
      </div>
    </section>
  );
}
