import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../../hooks/useTheme';

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const linkClassName = ({ isActive }: { isActive: boolean }) =>
    `navbar__link${isActive ? ' navbar__link--active' : ''}`;

  return (
    <header className="navbar">
      <div className="navbar__brand">
        <span className="navbar__badge">UF</span>
        <div>
          <p className="navbar__title">University Final</p>
          <p className="navbar__subtitle">React TypeScript Dashboard</p>
        </div>
      </div>

      <button
        className="navbar__menu-button"
        type="button"
        onClick={() => setIsMenuOpen((value) => !value)}
        aria-expanded={isMenuOpen}
        aria-controls="primary-navigation"
      >
        Menu
      </button>

      <nav className={`navbar__nav${isMenuOpen ? ' navbar__nav--open' : ''}`} id="primary-navigation">
        <NavLink className={linkClassName} to="/" onClick={() => setIsMenuOpen(false)}>
          Home
        </NavLink>
        <NavLink className={linkClassName} to="/explore" onClick={() => setIsMenuOpen(false)}>
          Explore
        </NavLink>
        <NavLink className={linkClassName} to="/favorites" onClick={() => setIsMenuOpen(false)}>
          Favorites
        </NavLink>
      </nav>

      <div className="navbar__actions">
        <button className="navbar__theme-toggle" type="button" onClick={toggleTheme}>
          {theme === 'dark' ? 'Light mode' : 'Dark mode'}
        </button>

        <button
          className="navbar__menu-button"
          type="button"
          onClick={() => setIsMenuOpen((value) => !value)}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
        >
          Menu
        </button>
      </div>
    </header>
  );
}
