import badmintonPlayerImg from '../assets/figma/badminton-player.png';
import cricketBatsmanImg from '../assets/figma/cricket-batsman.png';
import soccerPlayerImg from '../assets/figma/soccer-player.png';
import { StatusBadge } from './StatusBadge';
import './HeroSection.css';

interface HeroSectionProps {
  onJoinClick: () => void;
  onExploreClick: () => void;
}

export function HeroSection({ onJoinClick, onExploreClick }: HeroSectionProps) {
  return (
    <section id="home" className="hero">
      <div className="hero__content">
        <div className="hero__badges">
          <StatusBadge label="● ONE ISLAND. EVERY SPORT" variant="cyan" />
          <StatusBadge label="● LIVE MATCH" variant="red" />
        </div>

        <h1 className="hero__title">
          <span className="hero__title-primary">Unifying Sri Lanka's</span>
          <span className="hero__title-accent">Sports Ecosystem.</span>
        </h1>

        <p className="hero__subtitle">Train. Book. Compete.</p>

        <p className="hero__description">
          {
            'Discover sports venues, connect with expert coaches, join sports clubs, and explore new opportunities to play, train, and grow  all through one powerful platform.'
          }
        </p>

        <div className="hero__actions">
          <button
            type="button"
            className="hero__btn hero__btn--primary"
            onClick={onJoinClick}
          >
            {'Join Sporteo Now  →'}
          </button>
          <button
            type="button"
            className="hero__btn hero__btn--secondary"
            onClick={onExploreClick}
          >
            {'Explore Near You  ↗'}
          </button>
        </div>
      </div>

      <div className="hero__graphics" aria-hidden="true">
        <div className="hero__graphic hero__graphic--badminton">
          <img
            src={badmintonPlayerImg}
            alt=""
            className="hero__graphic-img"
          />
        </div>
        <div className="hero__graphic hero__graphic--cricket">
          <img
            src={cricketBatsmanImg}
            alt=""
            className="hero__graphic-img hero__graphic-img--flipped"
          />
        </div>
        <div className="hero__graphic hero__graphic--soccer">
          <img
            src={soccerPlayerImg}
            alt=""
            className="hero__graphic-img"
          />
        </div>
      </div>
    </section>
  );
}
