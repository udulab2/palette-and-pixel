import { useState, useEffect } from 'react';
import './ArtistsPage.css';

export default function ArtistsPage({ onSelectArtist }) {
  const [artists, setArtists] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/artists/')
      .then((res) => res.json())
      .then((data) => {
        setArtists(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to fetch artists:', err);
        setLoading(false);
      });
  }, []);

  return (
    <section className="artists-page">
      <div className="artists-header">
        <h1>Featured Studio Artists</h1>
        <p>Discover independent painters, illustrators, and mixed-media creators</p>
      </div>

      {loading ? (
        <div className="artists-empty">Loading artists...</div>
      ) : artists.length === 0 ? (
        <div className="artists-empty">No artists found in the gallery yet.</div>
      ) : (
        <div className="artists-grid">
          {artists.map((artist) => (
            <div className="artist-profile-card" key={artist.id}>
              <div className="artist-card-top">
                <img
                  src={artist.avatar_url}
                  alt={artist.name}
                  className="artist-avatar"
                />
                <div>
                  <h3>{artist.name}</h3>
                  <span className="artist-specialty">{artist.specialty}</span>
                </div>
              </div>

              <p className="artist-bio">
                {artist.bio || 'Independent artist sharing original creations on Palette & Pixel.'}
              </p>

              <div className="artist-card-footer">
                <span className="artwork-count">
                  {artist.artworks ? artist.artworks.length : 0} Artworks
                </span>
                <button
                  className="view-portfolio-btn"
                  onClick={() => onSelectArtist && onSelectArtist(artist.name)}
                >
                  View Works
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}