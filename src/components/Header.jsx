import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MapPin, Menu, X } from 'lucide-react';

export default function Header({ compact = false }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const navItems = [
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
    { to: '/privacy-policy', label: 'Privacy' },
    { to: '/terms', label: 'Terms' },
  ];

  return (
    <header className={`site-header ${compact ? 'site-header--compact' : ''}`}>
      <Link to="/" className="brand-link" onClick={() => setMenuOpen(false)}>
        <img
          src="./images/fresh-logo.webp"
          alt="Khachrod Fresh Logo"
          className="brand-logo"
          width="32"
          height="32"
        />
        <span className="brand-text">
          <span className="brand-name">Khachrod Fresh</span>
          <span className="brand-loc">
            <MapPin size={10} aria-hidden="true" /> Khachrod &amp; Villages
          </span>
        </span>
      </Link>

      <nav className="desktop-nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={`nav-link ${pathname === item.to ? 'is-active' : ''}`}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <button
        type="button"
        className="mobile-menu-btn"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        {menuOpen ? <X size={18} /> : <Menu size={18} />}
      </button>

      {menuOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Navigation links">
          <Link to="/" className="drawer-link" onClick={() => setMenuOpen(false)}>
            Home
          </Link>
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="drawer-link"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
