import { Search, LogIn, ShoppingCart } from 'lucide-react';
import './Navbar.css';

export default function Navbar({ cartCount = 0 }) {
  return (
    <header className="navbar">
      <div className="navbar-top">
        <a href="#home" className="brand-logo">
          Palette<br />&amp; Pixel
        </a>

        <div className="search-bar">
          <Search size={16} color="#64748B" />
          <input type="text" placeholder="Search artworks, artists, or styles..." />
        </div>

        <div className="nav-actions">
          <button className="icon-btn" aria-label="Login" title="Sign In">
            <LogIn size={22} />
          </button>
          <button className="icon-btn" aria-label="Shopping Cart" title="Cart">
            <ShoppingCart size={22} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
        </div>
      </div>

      <nav className="nav-links">
        <a href="#home" className="active">HOME</a>
        <a href="#explore">EXPLORE</a>
        <a href="#artists">ARTISTS</a>
        <a href="#about">ABOUT US</a>
        <a href="#categories">CATEGORIES</a>
      </nav>
    </header>
  );
}