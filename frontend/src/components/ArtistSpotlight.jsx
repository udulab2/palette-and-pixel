import './ArtistSpotlight.css';

const FEATURED_ARTISTS = [
  {
    id: 1,
    name: 'Kasun Silva',
    specialty: 'Digital Artist & Painter',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    works: [
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=300&q=80',
      'https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=300&q=80',
      'https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=300&q=80',
    ],
  },
  {
    id: 2,
    name: 'Nethmi Perera',
    specialty: 'Watercolor & Nature Illustrator',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
    works: [
      'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=300&q=80',
      'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=300&q=80',
      'https://images.unsplash.com/photo-1579783901586-d88db74b4fe4?auto=format&fit=crop&w=300&q=80',
    ],
  },
  {
    id: 3,
    name: 'Ravindu Jayawardena',
    specialty: 'Pencil Portraits & Charcoal',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    works: [
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=300&q=80',
      'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?auto=format&fit=crop&w=300&q=80',
      'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?auto=format&fit=crop&w=300&q=80',
    ],
  },
  {
    id: 4,
    name: 'Amaya Fernando',
    specialty: 'Abstract & Acrylic Murals',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    works: [
      'https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=300&q=80',
      'https://images.unsplash.com/photo-1501472312651-726afe119ff1?auto=format&fit=crop&w=300&q=80',
      'https://images.unsplash.com/photo-1515405295579-ba7b45403062?auto=format&fit=crop&w=300&q=80',
    ],
  },
];

export default function ArtistSpotlight() {
  return (
    <section className="spotlight-section" id="artists">
      <div className="section-header">
        <div>
          <h2>Artist Spotlight</h2>
          <p>Discover independent creators shaping contemporary art</p>
        </div>
        <a href="#artists" className="view-all-link">View All Artists →</a>
      </div>

      <div className="artists-grid">
        {FEATURED_ARTISTS.map((artist) => (
          <div className="artist-card" key={artist.id}>
            <img src={artist.avatar} alt={artist.name} className="artist-avatar" />
            <h3>{artist.name}</h3>
            <p className="artist-specialty">{artist.specialty}</p>
            <div className="mini-portfolio">
              {artist.works.map((workUrl, index) => (
                <img
                  key={index}
                  src={workUrl}
                  alt={`${artist.name} artwork ${index + 1}`}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}