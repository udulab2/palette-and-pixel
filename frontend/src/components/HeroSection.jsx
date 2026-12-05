import './HeroSection.css';

export default function HeroSection() {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay" />
      <div className="hero-content">
        <h1>Where Masterpieces Find a Home</h1>
        <p>
          Explore curated paintings, digital art, and sketches directly from independent artists.
        </p>
        <button className="hero-cta">Explore Collection</button>
      </div>
    </section>
  );
}