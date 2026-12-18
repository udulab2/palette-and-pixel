import { useState } from 'react';
import './AuthPages.css';

const API_BASE = 'http://127.0.0.1:8000/api';

export function LoginPage({ onNavigate, onAuthSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/auth/login/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Login failed. Please check your credentials.');
        setLoading(false);
        return;
      }

      localStorage.setItem('authToken', data.token);
      onAuthSuccess(data.user);
      onNavigate('profile');
    } catch (err) {
      setError('Cannot connect to server. Make sure Django backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-page">
      <div className="auth-card">
        <h1>Welcome Back</h1>
        <p className="auth-subtitle">Sign in to manage your collection and orders</p>

        {error && <p className="auth-error" style={{ color: '#f87171', fontSize: '0.88rem', textAlign: 'center' }}>{error}</p>}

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

          <button type="submit" className="auth-submit-btn" disabled={loading}>
            {loading ? 'Signing In...' : 'Sign In'}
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
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/auth/register/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Registration failed.');
        setLoading(false);
        return;
      }

      localStorage.setItem('authToken', data.token);
      onAuthSuccess(data.user);
      onNavigate('profile');
    } catch (err) {
      setError('Cannot connect to server. Make sure Django backend is running.');
    } finally {
      setLoading(false);
    }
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

        {error && <p className="auth-error" style={{ color: '#f87171', fontSize: '0.88rem', textAlign: 'center' }}>{error}</p>}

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

          <button type="submit" className="auth-submit-btn" disabled={loading}>
            {loading ? 'Creating Account...' : `Sign Up as ${formData.role === 'artist' ? 'Artist' : 'Collector'}`}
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
