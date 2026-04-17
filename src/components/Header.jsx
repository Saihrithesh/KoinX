import React from 'react';
import { Sun, Moon } from 'lucide-react';

const Header = ({ theme, toggleTheme }) => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <span className="koin">Koin</span>
          <span className="logo-x">X</span>
        </div>
        <div className="header-right">
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle Theme">
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        .header {
          background: var(--surface);
          border-bottom: 1px solid var(--border-color);
          padding: 1rem 0;
          position: sticky;
          top: 0;
          z-index: 100;
          transition: background 0.3s, border-color 0.3s;
        }
        .header-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 1.5rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logo {
          font-size: 1.5rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          font-family: 'Outfit', sans-serif;
        }
        .koin { color: var(--primary); }
        .logo-x { color: #FFB100; margin-left: 2px; }
        
        .header-right {
          display: flex;
          align-items: center;
        }

        .theme-toggle {
          background: none;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0.5rem;
          border-radius: 50%;
          transition: background 0.2s, color 0.2s;
        }
        .theme-toggle:hover {
          background: rgba(0, 0, 0, 0.05);
          color: var(--primary);
        }
        [data-theme='dark'] .theme-toggle:hover {
          background: rgba(255, 255, 255, 0.05);
        }
      `}} />
    </header>
  );
};

export default Header;
