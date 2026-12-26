import { useState, useEffect } from 'react';
import './ProfilePage.css';

const API_BASE = 'http://127.0.0.1:8000/api';

export default function ProfilePage({ user, onUpdateUser, onLogout, onNavigate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [orders, setOrders] = useState([]);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
    avatar: user?.avatar || '',
  });

  // Profile picture file upload states
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState('');

  // Artist artwork upload states
  const [artTitle, setArtTitle] = useState('');
  const [artPrice, setArtPrice] = useState('');
  const [artCategory, setArtCategory] = useState('Digital');
  const [artFile, setArtFile] = useState(null);
  const [artUploading, setArtUploading] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        bio: user.bio || '',
        avatar: user.avatar || '',
      });
    }
  }, [user]);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (!user || !token) return;

    fetch(`${API_BASE}/orders/`, {
      headers: { Authorization: `Token ${token}` },
    })
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => setOrders(data))
      .catch(() => setOrders([]));
  }, [user]);

  if (!user) {
    return (
      <section className="profile-page">
        <div className="profile-card empty-profile">
          <h2>Please Sign In</h2>
          <p>You need an account to view and edit your profile.</p>
          <button
            className="primary-btn"
            onClick={() => onNavigate('login')}
          >
            Go to Sign In
          </button>
        </div>
      </section>
    );
  }

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');

    const token = localStorage.getItem('authToken');
    const payload = new FormData();
    payload.append('name', formData.name);
    payload.append('bio', formData.bio);
    if (avatarFile) {
      payload.append('avatar_file', avatarFile);
    }

    try {
      const res = await fetch(`${API_BASE}/auth/profile/`, {
        method: 'PATCH',
        headers: {
          Authorization: `Token ${token}`,
        },
        body: payload,
      });

      const data = await res.json();
      if (!res.ok) {
        setMessage(data.error || 'Failed to update profile.');
        return;
      }

      onUpdateUser(data.user);
      setIsEditing(false);
      setAvatarFile(null);
      setAvatarPreview('');
      setMessage('Profile updated successfully!');
    } catch (err) {
      setMessage('Could not connect to server.');
    } finally {
      setSaving(false);
    }
  };

  const handleUploadArtwork = async (e) => {
    e.preventDefault();
    if (!artFile) return alert('Please select an artwork image.');

    setArtUploading(true);
    const token = localStorage.getItem('authToken');
    const payload = new FormData();
    payload.append('title', artTitle);
    payload.append('price', artPrice);
    payload.append('category', artCategory);
    payload.append('image_file', artFile);

    try {
      const res = await fetch(`${API_BASE}/artworks/upload/`, {
        method: 'POST',
        headers: { Authorization: `Token ${token}` },
        body: payload,
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || 'Upload failed.');
      } else {
        alert('Artwork uploaded successfully!');
        setArtTitle('');
        setArtPrice('');
        setArtFile(null);
      }
    } catch {
      alert('Could not connect to server.');
    } finally {
      setArtUploading(false);
    }
  };

  return (
    <section className="profile-page">
      <div className="profile-card">
        <div className="profile-header">
          <img src={user.avatar} alt={user.name} className="profile-avatar" />
          <div className="profile-title">
            <span className="role-badge">
              {user.role === 'artist' ? 'Independent Artist' : 'Collector / Buyer'}
            </span>
            <h1>{user.name}</h1>
            <p className="profile-email">{user.email}</p>
          </div>
          <div className="profile-actions">
            <button
              className="secondary-btn"
              onClick={() => {
                setIsEditing(!isEditing);
                setMessage('');
                setAvatarFile(null);
                setAvatarPreview('');
              }}
            >
              {isEditing ? 'Cancel' : 'Edit Profile'}
            </button>
            <button className="logout-btn" onClick={onLogout}>
              Sign Out
            </button>
          </div>
        </div>

        {message && (
          <p style={{ color: '#4ade80', fontSize: '0.9rem', marginTop: '1rem' }}>
            {message}
          </p>
        )}

        {isEditing ? (
          <form onSubmit={handleSave} className="profile-edit-form">
            <div className="form-group">
              <label>Display Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label>Profile Picture (Upload from Computer)</label>
              <input type="file" accept="image/*" onChange={handleAvatarChange} />
              {(avatarPreview || user.avatar) && (
                <img
                  src={avatarPreview || user.avatar}
                  alt="Preview"
                  style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    marginTop: '0.5rem',
                  }}
                />
              )}
            </div>

            <div className="form-group">
              <label>Bio</label>
              <textarea
                rows="3"
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              />
            </div>

            <button type="submit" className="primary-btn" disabled={saving}>
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        ) : (
          <div className="profile-body">
            <div className="profile-section">
              <h3>About</h3>
              <p>{user.bio || 'No bio added yet.'}</p>
            </div>

            <div className="profile-stats">
              <div className="stat-box">
                <span className="stat-value">{orders.length}</span>
                <span className="stat-label">Orders Placed</span>
              </div>
              <div className="stat-box">
                <span className="stat-value">0</span>
                <span className="stat-label">Saved Artworks</span>
              </div>
              {user.role === 'artist' && (
                <div className="stat-box">
                  <span className="stat-value">0</span>
                  <span className="stat-label">Listed Works</span>
                </div>
              )}
            </div>

            <div className="profile-section" style={{ marginTop: '2rem' }}>
              <h3>Order History</h3>
              {orders.length === 0 ? (
                <p style={{ color: '#94a3b8' }}>You haven&apos;t placed any orders yet.</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '0.75rem' }}>
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      style={{
                        background: '#0f1219',
                        border: '1px solid #232838',
                        borderRadius: '12px',
                        padding: '1rem',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <strong>Order #{order.id}</strong>
                        <span style={{ color: '#e63946', fontWeight: 600 }}>{order.status}</span>
                      </div>
                      <p style={{ color: '#94a3b8', fontSize: '0.85rem', margin: '0 0 0.75rem' }}>
                        {order.created_at} • Total: ${order.total_amount.toFixed(2)}
                      </p>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                        {order.items.map((item) => (
                          <div
                            key={item.id}
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              fontSize: '0.9rem',
                              color: '#cbd5e1',
                            }}
                          >
                            <span>
                              {item.artwork_title} ({item.frame})
                            </span>
                            <span>${item.price.toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {user.role === 'artist' && (
              <div className="profile-section" style={{ marginTop: '2rem' }}>
                <h3>Upload New Artwork</h3>
                <form onSubmit={handleUploadArtwork} className="profile-edit-form">
                  <div className="form-group">
                    <label>Title</label>
                    <input
                      type="text"
                      value={artTitle}
                      onChange={(e) => setArtTitle(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Price ($)</label>
                    <input
                      type="number"
                      step="0.01"
                      value={artPrice}
                      onChange={(e) => setArtPrice(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Category</label>
                    <select value={artCategory} onChange={(e) => setArtCategory(e.target.value)}>
                      <option value="Digital">Digital</option>
                      <option value="Landscapes">Landscapes</option>
                      <option value="Abstract">Abstract</option>
                      <option value="Portraits">Portraits</option>
                      <option value="Traditional">Traditional</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Artwork Image</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setArtFile(e.target.files[0])}
                      required
                    />
                  </div>

                  <button type="submit" className="primary-btn" disabled={artUploading}>
                    {artUploading ? 'Uploading...' : 'Upload Artwork'}
                  </button>
                </form>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}