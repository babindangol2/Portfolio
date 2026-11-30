import { useState } from 'react';
import type { NavItem } from '../../types';
import { useNavbarVisibility } from '../../hooks';
import './Navigation.css';

interface NavigationProps {
  items: NavItem[];
  theme: 'dark' | 'light';
  onThemeToggle: () => void;
}

export function Navigation({ items, theme, onThemeToggle }: NavigationProps) {
  const [activeItem, setActiveItem] = useState<string | null>(null);
  const { isAtTop } = useNavbarVisibility();

  const handleClick = (item: NavItem) => {
    setActiveItem(item.id);
  };

  return (
    <nav
      className={`navigation ${isAtTop ? 'at-top' : 'scrolled'}`}
    >
      <div className="nav-pill">
        {items.map((item) => (
          <a
            key={item.id}
            href={item.href}
            target={item.isExternal ? '_blank' : undefined}
            rel={item.isExternal ? 'noopener noreferrer' : undefined}
            className={`nav-item ${activeItem === item.id ? 'active' : ''}`}
            onClick={() => handleClick(item)}
          >
            {item.label}
          </a>
        ))}
        <button
          className="theme-toggle"
          type="button"
          onClick={onThemeToggle}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.2 15.5A8.5 8.5 0 0 1 8.5 3.8 8.5 8.5 0 1 0 20.2 15.5Z" />
            </svg>
          )}
        </button>
      </div>
    </nav>
  );
}

export default Navigation;
