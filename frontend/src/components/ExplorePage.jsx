import { useState, useEffect } from 'react';
import './ExplorePage.css';

const CATEGORIES = ['All', 'Landscapes', 'Abstract', 'Portraits', 'Traditional', 'Digital'];

export default function ExplorePage({ onAddToCart, onSelectArtwork, searchQuery }) {
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/artworks/')
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.map((item) => ({
          id: item.id,
          title: item.title,
          artist: item.artist_name,
          category: item.category,
          price: Number(item.price),
          image: item.image_url,
          is_featured: item.is_featured,
        }));
        setArtworks(formatted);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to fetch artworks:', err);
        setLoading(false);
      });
  }, []);

  const filteredArtworks = artworks
    .filter((art) => {
      const matchesCategory =
        selectedCategory === 'All' || art.category === selectedCategory;
      const matchesSearch =
        art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        art.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
        art.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      return 0;
    });

  return (
    <section className="explore-page">
      <div className="explore-header">
        <h1>Explore Marketplace</h1>
        <p>Filter original artworks by medium, style, or independent artist</p>
      </div>

      <div className="filter-toolbar">
        <div className="category-pills">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              className={`pill-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <select
          className="sort-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="featured">Sort by: Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>

      {loading ? (
        <div className="empty-state">
          <h3>Loading gallery artworks...</h3>
        </div>
      ) : filteredArtworks.length === 0 ? (
        <div className="empty-state">
          <h3>No artworks found</h3>
          <p>Try clearing your search or selecting another category.</p>
        </div>
      ) : (
        <div className="explore-grid">
          {filteredArtworks.map((art) => (
            <div className="art-card" key={art.id}>
              <div className="art-image-wrap">
                <span className="category-badge">{art.category}</span>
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
      )}
    </section>
  );
}