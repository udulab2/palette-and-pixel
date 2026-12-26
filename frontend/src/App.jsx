import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ArtistSpotlight from './components/ArtistSpotlight';
import CuratedCollections from './components/CuratedCollections';
import FeaturedArtworks from './components/FeaturedArtworks';
import ExplorePage from './components/ExplorePage';
import ArtistsPage from './components/ArtistsPage';
import AboutUsPage from './components/AboutUsPage';
import CategoriesPage from './components/CategoriesPage';
import { LoginPage, SignUpPage } from './components/AuthPages';
import ProfilePage from './components/ProfilePage';
import CartDrawer from './components/CartDrawer';
import ArtworkModal from './components/ArtworkModal'; // 1. ArtworkModal import kala

const API_BASE = 'http://127.0.0.1:8000/api';

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activePage, setActivePage] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentUser, setCurrentUser] = useState(null);
  const [selectedArtwork, setSelectedArtwork] = useState(null); // 2. Modal state eka

  // Page refresh kalama auto-login wenna
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (!token) return;

    fetch(`${API_BASE}/auth/profile/`, {
      headers: {
        Authorization: `Token ${token}`,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error('Invalid token');
        return res.json();
      })
      .then((data) => {
        if (data.user) setCurrentUser(data.user);
      })
      .catch(() => {
        localStorage.removeItem('authToken');
        setCurrentUser(null);
      });
  }, []);

  // 3. Frame parameter ekath ekka Add to Cart
  const handleAddToCart = (artwork, frame = 'unframed') => {
    const newItem = {
      ...artwork,
      cartItemId: Date.now() + Math.random(),
      frame,
    };
    setCart((prev) => [...prev, newItem]);
    setIsCartOpen(true);
  };

  const handleRemoveFromCart = (cartItemId) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const handleUpdateFrame = (cartItemId, frame) => {
    setCart((prev) =>
      prev.map((item) =>
        item.cartItemId === cartItemId ? { ...item, frame } : item
      )
    );
  };

  const handleSelectArtist = (artistName) => {
    setSearchQuery(artistName);
    setActivePage('explore');
  };

  const handleSelectCategory = (categoryName) => {
    setSearchQuery(categoryName);
    setActivePage('explore');
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    setCurrentUser(null);
    setActivePage('home');
  };

  return (
    <div>
      <Navbar
        cartCount={cart.length}
        activePage={activePage}
        onNavigate={setActivePage}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenCart={() => setIsCartOpen(true)}
        currentUser={currentUser}
      />

      {activePage === 'home' && (
        <>
          <HeroSection />
          <ArtistSpotlight />
          <CuratedCollections />
          {/* 4. onSelectArtwork pass kala */}
          <FeaturedArtworks
            onAddToCart={handleAddToCart}
            onSelectArtwork={setSelectedArtwork}
          />
        </>
      )}

      {activePage === 'explore' && (
        /* 5. onSelectArtwork pass kala */
        <ExplorePage
          onAddToCart={handleAddToCart}
          onSelectArtwork={setSelectedArtwork}
          searchQuery={searchQuery}
        />
      )}

      {activePage === 'artists' && (
        <ArtistsPage onSelectArtist={handleSelectArtist} />
      )}

      {activePage === 'about' && (
        <AboutUsPage onNavigate={setActivePage} />
      )}

      {activePage === 'categories' && (
        <CategoriesPage onSelectCategory={handleSelectCategory} />
      )}

      {activePage === 'login' && (
        <LoginPage
          onNavigate={setActivePage}
          onAuthSuccess={setCurrentUser}
        />
      )}

      {activePage === 'signup' && (
        <SignUpPage
          onNavigate={setActivePage}
          onAuthSuccess={setCurrentUser}
        />
      )}

      {activePage === 'profile' && (
        <ProfilePage
          user={currentUser}
          onUpdateUser={setCurrentUser}
          onLogout={handleLogout}
          onNavigate={setActivePage}
        />
      )}

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onRemoveItem={handleRemoveFromCart}
        onUpdateFrame={handleUpdateFrame}
        onClearCart={() => setCart([])}
        onNavigate={setActivePage}
      />

      {/* 6. CartDrawer ekata yatin ArtworkModal add kala */}
      <ArtworkModal
        artwork={selectedArtwork}
        onClose={() => setSelectedArtwork(null)}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
}

export default App;
