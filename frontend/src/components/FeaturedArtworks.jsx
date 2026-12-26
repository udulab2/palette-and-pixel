import { useState, useEffect } from 'react';
import './FeaturedArtworks.css';

export default function FeaturedArtworks({ onAddToCart, onSelectArtwork }) {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/artworks/')
      .then((res) => res.json())
      .then((data) => {
        const items = data
          .filter((item) => item.is_featured)
          .map((item) => ({
            id: item.id,
            title: item.title,
            artist: item.artist_name,
            price: Number(item.price),
            image: item.image_url,
          }));
        setFeatured(items);
      })
      .catch((err) => console.error('Error loading featured artworks:', err));
  }, []);

  return (
    <section className="featured-section">
      <div className="section-header">
        <h2>Featured Artworks</h2>
        <p>Handpicked original pieces from our independent studio community</p>
      </div>

      <div className="featured-grid">
        {featured.map((art) => (
          <div className="art-card" key={art.id}>
            <div className="art-image-wrap">
              <img
                src={art.image}
                alt={art.title}
                onClick={() => onSelectArtwork && onSelectArtwork(art)}
                style={{ cursor: 'pointer' }}
              />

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