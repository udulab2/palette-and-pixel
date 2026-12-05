import './CuratedCollections.css';

const COLLECTIONS = [
  {
    id: 1,
    title: 'Island Landscapes',
    count: '42 Artworks',
    image: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 2,
    title: 'Abstract Expressions',
    count: '68 Artworks',
    image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 3,
    title: 'Modern Portraits',
    count: '35 Artworks',
    image: 'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 4,
    title: 'Traditional Craft',
    count: '29 Artworks',
    image: 'https://images.unsplash.com/photo-1579783901586-d88db74b4fe4?auto=format&fit=crop&w=600&q=80',
  },
];

export default function CuratedCollections() {
  return (
    <section className="collections-section" id="categories">
      <div className="section-header">
        <div>
          <h2>Curated Collections</h2>
          <p>Browse handpicked themes and artistic mediums</p>
        </div>
        <a href="#categories" className="view-all-link">All Categories →</a>
      </div>

      <div className="collections-grid">
        {COLLECTIONS.map((item) => (
          <div className="collection-card" key={item.id}>
            <img src={item.image} alt={item.title} />
            <div className="collection-overlay">
              <h3>{item.title}</h3>
              <span>{item.count}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}