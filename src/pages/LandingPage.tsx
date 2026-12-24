import { EcosystemSection } from '../components/landing/EcosystemSection';
import { Footer } from '../components/landing/Footer';
import { HeroSection } from '../components/landing/HeroSection';
import { Navbar } from '../components/landing/Navbar';
import { SportsCategoriesSection } from '../components/landing/SportsCategoriesSection';

export function LandingPage() {
  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-dark-primary text-light-primary">
      <Navbar />
      <main>
        <HeroSection />
        <EcosystemSection />
        <SportsCategoriesSection />
      </main>
      <Footer />
    </div>
  );
}
