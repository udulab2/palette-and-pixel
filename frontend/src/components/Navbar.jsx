import { Search, LogIn, User, ShoppingCart } from 'lucide-react';
import './Navbar.css';

export default function Navbar({
  cartCount = 0,
  activePage = 'home',
  onNavigate,
  searchQuery = '',
  onSearchChange,
  onOpenCart,
  currentUser = null,
}) {
  const handleSearchInput = (e) => {
    onSearchChange(e.target.value);
    if (activePage !== 'explore' && e.target.value.trim() !== '') {
      onNavigate('explore');
    }
  };

  return (
    <header className="navbar">
      <div className="navbar-top">
        <a
          href="#home"
          className="brand-logo"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
        >
          Palette<br />&amp; Pixel
        </a>

        <div className="search-bar">
          <Search size={16} color="#64748B" />
          <input
            type="text"
            placeholder="Search artworks, artists, or styles..."
            value={searchQuery}
            onChange={handleSearchInput}
          />
        </div>

        <div className="nav-actions">
          <button
            className="icon-btn"
            aria-label={currentUser ? 'Profile' : 'Login'}
            title={currentUser ? currentUser.name : 'Sign In'}
            onClick={() => onNavigate(currentUser ? 'profile' : 'login')}
          >
            {currentUser ? <User size={22} /> : <LogIn size={22} />}
          </button>
          <button
            className="icon-btn"
            aria-label="Shopping Cart"
            title="Cart"
            onClick={onOpenCart}
          >
            <ShoppingCart size={22} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
        </div>
      </div>

      <nav className="nav-links">
        <a
          href="#home"
          className={activePage === 'home' ? 'active' : ''}
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
        >
          HOME
        </a>
        <a
          href="#explore"
          className={activePage === 'explore' ? 'active' : ''}
          onClick={(e) => {
            e.preventDefault();
            onSearchChange('');
            onNavigate('explore');
          }}
        >
          EXPLORE
        </a>
        <a
          href="#artists"
          className={activePage === 'artists' ? 'active' : ''}
          onClick={(e) => {
            e.preventDefault();
            onNavigate('artists');
          }}
        >
          ARTISTS
        </a>
        <a href="#about" onClick={() => onNavigate('home')}>ABOUT US</a>
        <a
          href="#categories"
          onClick={(e) => {
            e.preventDefault();
            onSearchChange('');
            onNavigate('explore');
          }}
        >
          CATEGORIES
        </a>
      </nav>
    </header>
  );
}
