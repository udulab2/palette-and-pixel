import { useState } from 'react';
import './ProfilePage.css';

export default function ProfilePage({ user, onUpdateUser, onLogout, onNavigate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
    avatar: user?.avatar || '',
  });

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

  const handleSave = (e) => {
    e.preventDefault();
    onUpdateUser({ ...user, ...formData });
    setIsEditing(false);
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
              onClick={() => setIsEditing(!isEditing)}
            >
              {isEditing ? 'Cancel' : 'Edit Profile'}
            </button>
            <button className="logout-btn" onClick={onLogout}>
              Sign Out
            </button>
          </div>
        </div>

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
              <label>Avatar Image URL</label>
              <input
                type="url"
                value={formData.avatar}
                onChange={(e) => setFormData({ ...formData, avatar: e.target.value })}
                placeholder="https://..."
              />
            </div>

            <div className="form-group">
              <label>Bio</label>
              <textarea
                rows="3"
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              />
            </div>

            <button type="submit" className="primary-btn">
              Save Changes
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
                <span className="stat-value">0</span>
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
          </div>
        )}
      </div>
    </section>
  );
}
