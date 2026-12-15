import { useEffect, useState } from 'react';
import { EcosystemSection } from './components/EcosystemSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { SportsCategoriesSection } from './components/SportsCategoriesSection';
import type { EcosystemRoleCard, SportCategoryItem } from './data/landing';
import './App.css';

export function App() {
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 3200);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const handleCardAction = (card: EcosystemRoleCard) => {
    setNotice(`${card.title}: ${card.ctaLabel}`);
  };

  const handleSelectSport = (category: SportCategoryItem) => {
    setNotice(`Selected sport: ${category.name}`);
  };

  const handleExploreNearYou = () => {
    const sportsEl = document.getElementById('sports');
    sportsEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="landing-page">
      <Navbar
        onLoginClick={() => setNotice('Login flow selected')}
        onRegisterClick={() => setNotice('Register flow selected')}
      />
      <main>
        <HeroSection
          onJoinClick={() => setNotice('Join Sporteo Now — Registration')}
          onExploreClick={handleExploreNearYou}
        />
        <EcosystemSection onCardAction={handleCardAction} />
        <SportsCategoriesSection onSelectSport={handleSelectSport} />
      </main>
      <Footer />

      {notice && (
        <div className="landing-notice" role="status" aria-live="polite">
          <span>{notice}</span>
          <button
            type="button"
            className="landing-notice__close"
            aria-label="Dismiss notification"
            onClick={() => setNotice(null)}
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
