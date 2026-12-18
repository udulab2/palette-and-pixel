import { useState } from 'react';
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

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activePage, setActivePage] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentUser, setCurrentUser] = useState(null);

  const handleAddToCart = (artwork) => {
    const newItem = {
      ...artwork,
      cartItemId: Date.now() + Math.random(),
      frame: 'unframed',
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
          <FeaturedArtworks onAddToCart={handleAddToCart} />
        </>
      )}

      {activePage === 'explore' && (
        <ExplorePage
          onAddToCart={handleAddToCart}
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
      />
    </div>
  );
}

export default App;
