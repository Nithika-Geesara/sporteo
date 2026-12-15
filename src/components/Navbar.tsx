import { useState } from 'react';
import { NAV_LINKS } from '../data/landing';
import { BrandLogo } from './BrandLogo';
import './Navbar.css';

interface NavbarProps {
  onLoginClick: () => void;
  onRegisterClick: () => void;
}

export function Navbar({ onLoginClick, onRegisterClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="navbar-wrapper">
      <nav className="navbar" aria-label="Primary navigation">
        <div className="navbar__brand">
          <BrandLogo />
        </div>

        <ul className="navbar__menu">
          {NAV_LINKS.map((item) => (
            <li key={item.label} className="navbar__menu-item">
              <a className="navbar__link" href={item.href}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="navbar__actions">
          <button
            type="button"
            className="navbar__btn navbar__btn--login"
            onClick={onLoginClick}
          >
            Login
          </button>
          <button
            type="button"
            className="navbar__btn navbar__btn--register"
            onClick={onRegisterClick}
          >
            Register
          </button>
        </div>

        <button
          type="button"
          className="navbar__toggle"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {mobileOpen && (
        <div className="navbar__drawer">
          <ul className="navbar__drawer-links">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  className="navbar__drawer-link"
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="navbar__drawer-actions">
            <button
              type="button"
              className="navbar__btn navbar__btn--login"
              onClick={() => {
                setMobileOpen(false);
                onLoginClick();
              }}
            >
              Login
            </button>
            <button
              type="button"
              className="navbar__btn navbar__btn--register"
              onClick={() => {
                setMobileOpen(false);
                onRegisterClick();
              }}
            >
              Register
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
