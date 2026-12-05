import './FeaturedArtworks.css';

const ARTWORKS = [
  {
    id: 101,
    title: 'Crimson Dusk Over Kandy',
    artist: 'Kasun Silva',
    price: 45.0,
    image: 'https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 102,
    title: 'Lotus Pond Reflections',
    artist: 'Nethmi Perera',
    price: 38.0,
    image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 103,
    title: 'Monochrome Gaze',
    artist: 'Ravindu Jayawardena',
    price: 55.0,
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 104,
    title: 'Teal & Ochre Horizon',
    artist: 'Amaya Fernando',
    price: 62.0,
    image: 'https://images.unsplash.com/photo-1501472312651-726afe119ff1?auto=format&fit=crop&w=600&q=80',
  },
];

export default function FeaturedArtworks({ onAddToCart }) {
  return (
    <section className="featured-section" id="explore">
      <div className="section-header">
        <div>
          <h2>Featured Artworks</h2>
          <p>Original pieces available for immediate acquisition and framing</p>
        </div>
        <a href="#explore" className="view-all-link">Explore Marketplace →</a>
      </div>

      <div className="artworks-grid">
        {ARTWORKS.map((art) => (
          <div className="art-card" key={art.id}>
            <div className="art-image-wrap">
              <img src={art.image} alt={art.title} />
            </div>
            <div className="art-info">
              <h3>{art.title}</h3>
              <p className="art-artist">by {art.artist}</p>
              <div className="art-footer">
                <span className="art-price">${art.price.toFixed(2)}</span>
                <button
                  className="add-cart-btn"
                  onClick={() => onAddToCart(art)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}