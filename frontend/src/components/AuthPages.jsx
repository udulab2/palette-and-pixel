import { useState } from 'react';
import './AuthPages.css';

export function LoginPage({ onNavigate, onAuthSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Temporary mock login before Django JWT/Session backend connection
    onAuthSuccess({
      name: email.split('@')[0] || 'Art Lover',
      email,
      role: 'buyer',
      bio: 'Collecting original independent artworks on Palette & Pixel.',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
    });
    onNavigate('profile');
  };

  return (
    <section className="auth-page">
      <div className="auth-card">
        <h1>Welcome Back</h1>
        <p className="auth-subtitle">Sign in to manage your collection and orders</p>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              required
              placeholder="udula@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="auth-submit-btn">
            Sign In
          </button>
        </form>

        <p className="auth-switch">
          Don&apos;t have an account?{' '}
          <button type="button" onClick={() => onNavigate('signup')}>
            Create Account
          </button>
        </p>
      </div>
    </section>
  );
}

export function SignUpPage({ onNavigate, onAuthSuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'buyer',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAuthSuccess({
      name: formData.name,
      email: formData.email,
      role: formData.role,
      bio:
        formData.role === 'artist'
          ? 'Independent artist sharing original works on Palette & Pixel.'
          : 'Art enthusiast & collector.',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
    });
    onNavigate('profile');
  };

  return (
    <section className="auth-page">
      <div className="auth-card">
        <h1>Create Account</h1>
        <p className="auth-subtitle">Join the Palette &amp; Pixel creative community</p>

        <div className="role-toggle">
          <button
            type="button"
            className={formData.role === 'buyer' ? 'active' : ''}
            onClick={() => setFormData({ ...formData, role: 'buyer' })}
          >
            Collector / Buyer
          </button>
          <button
            type="button"
            className={formData.role === 'artist' ? 'active' : ''}
            onClick={() => setFormData({ ...formData, role: 'artist' })}
          >
            Independent Artist
          </button>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              required
              placeholder="Udula Bandara"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              required
              placeholder="udula@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              required
              placeholder="Create a strong password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
          </div>

          <button type="submit" className="auth-submit-btn">
            Sign Up as {formData.role === 'artist' ? 'Artist' : 'Collector'}
          </button>
        </form>

        <p className="auth-switch">
          Already have an account?{' '}
          <button type="button" onClick={() => onNavigate('login')}>
            Sign In
          </button>
        </p>
      </div>
    </section>
  );
}
