import { useState, useEffect, useCallback } from 'react';
import './Navbar.css';

// ForgeAI logo icon — Refined enterprise studio mark
const ForgeIcon = () => (
  <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
    <rect width="28" height="28" rx="6" fill="var(--text-primary)" />
    <path d="M8 10h5M8 14h3M8 18h4" stroke="var(--bg-base)" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M16 9l4 5-4 5" stroke="var(--bg-surface)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="20" cy="14" r="1.2" fill="var(--accent)"/>
  </svg>
);

const NAV_LINKS = [
  { label: 'Product', href: '#product-demo' },
  { label: 'Platform', href: '#architecture' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Capabilities', href: '#capabilities' },
];

export default function Navbar({ onSignInClick, onCommandOpen, currentTheme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoClickCount, setLogoClickCount] = useState(0);
  const [easterEgg, setEasterEgg] = useState(false);

  // Scroll state
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on ESC
  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [menuOpen]);

  // Lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleNavClick = useCallback((e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleStartBuilding = (e) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector('#product-demo');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Easter egg — 5 clicks on logo
  const handleLogoClick = () => {
    const next = logoClickCount + 1;
    setLogoClickCount(next);
    if (next >= 5) {
      setEasterEgg(true);
      setLogoClickCount(0);
      setTimeout(() => setEasterEgg(false), 3000);
    }
  };

  return (
    <>
      <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`} role="banner">
        <div className="navbar__inner">
          {/* Logo */}
          <button
            className="navbar__logo"
            onClick={handleLogoClick}
            aria-label="ForgeAI home"
          >
            <ForgeIcon />
            <span className="navbar__wordmark">ForgeAI</span>
            <span className="navbar__tag">Studio</span>
          </button>

          {/* ⌘K trigger button */}
          {onCommandOpen && (
            <button
              className="navbar__kbd"
              onClick={onCommandOpen}
              aria-label="Open command palette (Control + K)"
              title="Search ForgeAI (Ctrl+K)"
            >
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.3"/>
                <path d="M11 11l3.5 3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
              </svg>
              <span>Search</span>
              <kbd>⌘K</kbd>
            </button>
          )}

          {/* Desktop nav links */}
          <nav className="navbar__links" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="navbar__link"
                onClick={(e) => handleNavClick(e, link.href)}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop actions */}
          <div className="navbar__actions">
            {/* Theme Switcher Segmented Control */}
            <div className="theme-switcher" role="radiogroup" aria-label="Theme mode">
              <button
                className={`theme-btn ${currentTheme === 'light' ? 'theme-btn--active' : ''}`}
                onClick={() => onToggleTheme('light')}
                aria-label="Switch to light theme"
                title="Light mode"
              >
                <span>☀</span>
                <span className="theme-btn-lbl">Light</span>
              </button>
              <button
                className={`theme-btn ${currentTheme === 'dark' ? 'theme-btn--active' : ''}`}
                onClick={() => onToggleTheme('dark')}
                aria-label="Switch to dark theme"
                title="Dark mode"
              >
                <span>🌙</span>
                <span className="theme-btn-lbl">Dark</span>
              </button>
            </div>

            <button
              className="btn btn-ghost navbar__signin"
              onClick={onSignInClick}
              aria-label="Sign in to ForgeAI"
            >
              Sign in
            </button>
            <button
              className="btn btn-primary"
              onClick={handleStartBuilding}
              aria-label="Start building with ForgeAI"
            >
              Start building
            </button>
          </div>

          {/* Hamburger */}
          <button
            className={`navbar__hamburger${menuOpen ? ' is-open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            <span className="hamburger-bar" />
            <span className="hamburger-bar" />
            <span className="hamburger-bar" />
          </button>
        </div>

        {/* Easter egg toast */}
        {easterEgg && (
          <div className="navbar__easter-egg" role="status" aria-live="polite">
            You found the forge studio. 🔥
          </div>
        )}
      </header>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div
          className="mobile-overlay"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <nav
        id="mobile-menu"
        className={`mobile-menu${menuOpen ? ' mobile-menu--open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <div className="mobile-menu__header">
          <div className="navbar__logo">
            <ForgeIcon />
            <span className="navbar__wordmark">ForgeAI</span>
          </div>
          <button
            className="mobile-menu__close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M2 2l14 14M16 2L2 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        <div className="mobile-menu__links">
          {/* Mobile Theme Switcher */}
          <div className="mobile-theme-row">
            <span className="mobile-theme-label">Theme</span>
            <div className="theme-switcher">
              <button
                className={`theme-btn ${currentTheme === 'light' ? 'theme-btn--active' : ''}`}
                onClick={() => onToggleTheme('light')}
              >
                <span>☀</span> Light
              </button>
              <button
                className={`theme-btn ${currentTheme === 'dark' ? 'theme-btn--active' : ''}`}
                onClick={() => onToggleTheme('dark')}
              >
                <span>🌙</span> Dark
              </button>
            </div>
          </div>

          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="mobile-menu__link"
              onClick={(e) => handleNavClick(e, link.href)}
              tabIndex={menuOpen ? 0 : -1}
            >
              {link.label}
            </a>
          ))}
          {onCommandOpen && (
            <button
              className="mobile-menu__link"
              onClick={() => { setMenuOpen(false); onCommandOpen(); }}
              style={{ textAlign: 'left', width: '100%' }}
              tabIndex={menuOpen ? 0 : -1}
            >
              Search commands (Ctrl+K)
            </button>
          )}
        </div>

        <div className="mobile-menu__footer">
          <button
            className="btn btn-ghost mobile-menu__signin"
            onClick={() => { setMenuOpen(false); onSignInClick(); }}
            tabIndex={menuOpen ? 0 : -1}
          >
            Sign in
          </button>
          <button
            className="btn btn-primary mobile-menu__start"
            onClick={handleStartBuilding}
            tabIndex={menuOpen ? 0 : -1}
          >
            Start building
          </button>
        </div>
      </nav>
    </>
  );
}
