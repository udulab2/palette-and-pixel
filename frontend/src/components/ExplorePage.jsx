import { useState } from 'react';
import './ExplorePage.css';

const ALL_ARTWORKS = [
  {
    id: 101,
    title: 'Crimson Dusk Over Kandy',
    artist: 'Kasun Silva',
    category: 'Landscapes',
    price: 45.0,
    image: 'https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 102,
    title: 'Lotus Pond Reflections',
    artist: 'Nethmi Perera',
    category: 'Landscapes',
    price: 38.0,
    image: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 103,
    title: 'Monochrome Gaze',
    artist: 'Ravindu Jayawardena',
    category: 'Portraits',
    price: 55.0,
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 104,
    title: 'Teal & Ochre Horizon',
    artist: 'Amaya Fernando',
    category: 'Abstract',
    price: 62.0,
    image: 'https://images.unsplash.com/photo-1501472312651-726afe119ff1?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 105,
    title: 'Temple Floral Offering',
    artist: 'Nethmi Perera',
    category: 'Traditional',
    price: 48.0,
    image: 'https://images.unsplash.com/photo-1579783901586-d88db74b4fe4?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 106,
    title: 'Neon Cyberpunk Rhythm',
    artist: 'Kasun Silva',
    category: 'Digital',
    price: 35.0,
    image: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 107,
    title: 'Burnt Sienna Geometry',
    artist: 'Amaya Fernando',
    category: 'Abstract',
    price: 75.0,
    image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 108,
    title: 'Silent Observer Study',
    artist: 'Ravindu Jayawardena',
    category: 'Portraits',
    price: 50.0,
    image: 'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?auto=format&fit=crop&w=600&q=80',
  },
];

const CATEGORIES = ['All', 'Landscapes', 'Abstract', 'Portraits', 'Traditional', 'Digital'];

export default function ExplorePage({ onAddToCart, searchQuery = '' }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');

  const filteredArtworks = ALL_ARTWORKS.filter((art) => {
    const matchesCategory =
      selectedCategory === 'All' || art.category === selectedCategory;
    const matchesSearch =
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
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

      {filteredArtworks.length === 0 ? (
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
      )}
    </section>
  );
}