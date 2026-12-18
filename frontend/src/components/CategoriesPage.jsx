import './CategoriesPage.css';

const CATEGORIES = [
  {
    name: 'Landscapes',
    description: 'Serene horizons, nature reflections, and atmospheric outdoor scenes.',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Abstract',
    description: 'Expressive color studies, bold geometry, and modern contemporary forms.',
    image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Portraits',
    description: 'Characterful figurative works, pencil sketches, and emotive studies.',
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Traditional',
    description: 'Hand-painted oils, acrylics, watercolors, and textured canvas pieces.',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Digital',
    description: 'High-resolution digital illustrations, concept art, and mixed media.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
  },
];

export default function CategoriesPage({ onSelectCategory }) {
  return (
    <section className="categories-page">
      <div className="categories-header">
        <h1>Browse by Category</h1>
        <p>Explore artworks curated across distinct styles and mediums</p>
      </div>

      <div className="categories-grid">
        {CATEGORIES.map((cat) => (
          <div
            key={cat.name}
            className="category-card"
            onClick={() => onSelectCategory && onSelectCategory(cat.name)}
          >
            <img src={cat.image} alt={cat.name} className="category-img" />
            <div className="category-overlay">
              <h3>{cat.name}</h3>
              <p>{cat.description}</p>
              <span className="category-link">Explore {cat.name} →</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
