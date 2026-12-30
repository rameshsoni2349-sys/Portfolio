import { useState } from 'react'
import { NAV_ITEMS, PROFILE } from '../data/resumeData'

export default function Navbar({ activeSection, theme, onToggleTheme, onOpenResume }) {
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand" onClick={closeMenu}>
          {PROFILE.name}
        </a>

        <nav className="header-nav" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeSection === item.id ? 'active' : ''}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="theme-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>

          <button
            type="button"
            className="btn btn-secondary btn-sm header-resume-btn"
            onClick={onOpenResume}
          >
            Resume
          </button>

          <button
            type="button"
            className="theme-btn menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-drawer">
          <div className="container mobile-drawer-inner">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeSection === item.id ? 'active' : ''}
                onClick={closeMenu}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              className="btn btn-secondary btn-sm mobile-resume-btn"
              onClick={() => {
                closeMenu()
                onOpenResume()
              }}
            >
              Preview Resume PDF
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
