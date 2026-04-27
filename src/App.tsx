import './index.css';
import PageLoader from './components/PageLoader';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import GamesSection from './components/GamesSection';
import TeamSection from './components/TeamSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  return (
    <div style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Grain Overlay */}
      <div className="grain-overlay" />
      
      {/* Scanlines */}
      <div className="scanlines" />

      {/* Page Loader */}
      <PageLoader />

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <HeroSection />

        {/* About Section */}
        <AboutSection />

        {/* Games Section */}
        <GamesSection />

        {/* Team Section */}
        <TeamSection />

        {/* Contact Section */}
        <ContactSection />

        {/* Footer */}
        <Footer />
      </main>
    </div>
  );
}

export default App;
