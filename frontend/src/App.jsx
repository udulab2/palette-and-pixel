import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ArtistSpotlight from './components/ArtistSpotlight';
import CuratedCollections from './components/CuratedCollections';
import FeaturedArtworks from './components/FeaturedArtworks';

function App() {
  const [cart, setCart] = useState([]);

  const handleAddToCart = (artwork) => {
    setCart((prev) => [...prev, artwork]);
  };

  return (
    <div>
      <Navbar cartCount={cart.length} />
      <HeroSection />
      <ArtistSpotlight />
      <CuratedCollections />
      <FeaturedArtworks onAddToCart={handleAddToCart} />
    </div>
  );
}

export default App;