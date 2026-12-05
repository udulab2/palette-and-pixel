import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ArtistSpotlight from './components/ArtistSpotlight';

function App() {
  return (
    <div>
      <Navbar cartCount={0} />
      <HeroSection />
      <ArtistSpotlight />
    </div>
  );
}

export default App;