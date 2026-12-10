import { useState, useMemo, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Search, ChevronRight } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { useProgress } from '../context/ProgressContext';

const ROUTE_META = {
  '/': { title: 'Dashboard', crumbs: [{ label: 'Dashboard', to: '/' }] },
  '/sorting': {
    title: 'Sorting Lab',
    crumbs: [
      { label: 'Dashboard', to: '/' },
      { label: 'Learning Labs', to: '/' },
      { label: 'Sorting Lab', to: '/sorting' },
    ],
  },
  '/structures': {
    title: 'Stack & Queue Lab',
    crumbs: [
      { label: 'Dashboard', to: '/' },
      { label: 'Learning Labs', to: '/' },
      { label: 'Stack & Queue Lab', to: '/structures' },
    ],
  },
  '/searching': {
    title: 'Searching Lab',
    crumbs: [
      { label: 'Dashboard', to: '/' },
      { label: 'Learning Labs', to: '/' },
      { label: 'Searching Lab', to: '/searching' },
    ],
  },
  '/progress': {
    title: 'My Progress',
    crumbs: [
      { label: 'Dashboard', to: '/' },
      { label: 'My Progress', to: '/progress' },
    ],
  },
  '/about': {
    title: 'About CodeLab',
    crumbs: [
      { label: 'Dashboard', to: '/' },
      { label: 'About CodeLab', to: '/about' },
    ],
  },
  '/settings': {
    title: 'Settings',
    crumbs: [
      { label: 'Dashboard', to: '/' },
      { label: 'Settings', to: '/settings' },
    ],
  },
};

const QUICK_JUMP_ITEMS = [
  { label: 'Dashboard', tag: 'Home', to: '/' },
  { label: 'Bubble Sort Simulator', tag: 'Sorting Lab', to: '/sorting?algo=bubble' },
  { label: 'Selection Sort Simulator', tag: 'Sorting Lab', to: '/sorting?algo=selection' },
  { label: 'Stack Simulator (LIFO)', tag: 'Data Structures', to: '/structures?tab=stack' },
  { label: 'Queue Simulator (FIFO)', tag: 'Data Structures', to: '/structures?tab=queue' },
  { label: 'Binary Search Simulator', tag: 'Searching Lab', to: '/searching' },
  { label: 'My Learning Progress', tag: 'Progress', to: '/progress' },
  { label: 'Preferences & Theme Settings', tag: 'Settings', to: '/settings' },
  { label: 'About CodeLab', tag: 'Info', to: '/about' },
];

export default function Navbar({ onOpenMobileMenu, theme, onToggleTheme }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { metrics } = useProgress();
  const [query, setQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const searchRef = useRef(null);

  const meta = ROUTE_META[location.pathname] || {
    title: 'CodeLab',
    crumbs: [{ label: 'Dashboard', to: '/' }],
  };

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return QUICK_JUMP_ITEMS.slice(0, 6);
    return QUICK_JUMP_ITEMS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) || item.tag.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectJump = (to) => {
    setDropdownOpen(false);
    setQuery('');
    navigate(to);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && filteredItems.length > 0) {
      e.preventDefault();
      handleSelectJump(filteredItems[0].to);
    } else if (e.key === 'Escape') {
      setDropdownOpen(false);
    }
  };

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="icon-btn mobile-menu-btn"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
        >
          <Menu size={18} />
        </button>

        <div className="topbar-title-group">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            {meta.crumbs.map((crumb, idx) => (
              <span
                key={crumb.label}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}
              >
                {idx > 0 && <ChevronRight size={12} aria-hidden="true" />}
                {idx === meta.crumbs.length - 1 ? (
                  <span style={{ color: 'var(--text-secondary)' }}>{crumb.label}</span>
                ) : (
                  <Link to={crumb.to}>{crumb.label}</Link>
                )}
              </span>
            ))}
          </nav>
          <h2 className="topbar-page-title">{meta.title}</h2>
        </div>
      </div>

      <div className="topbar-right">
        <div className="quick-search" ref={searchRef}>
          <div className="quick-search-input-wrap">
            <Search size={14} aria-hidden="true" />
            <input
              type="text"
              className="quick-search-input"
              placeholder="Jump to lab or concept..."
              aria-label="Quick navigation search"
              value={query}
              onFocus={() => setDropdownOpen(true)}
              onChange={(e) => {
                setQuery(e.target.value);
                setDropdownOpen(true);
              }}
              onKeyDown={handleKeyDown}
            />
          </div>

          {dropdownOpen && (
            <div className="quick-search-dropdown" role="listbox" aria-label="Quick navigation results">
              {filteredItems.length === 0 ? (
                <div
                  style={{
                    padding: '10px',
                    fontSize: '0.82rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  No matching labs or concepts.
                </div>
              ) : (
                filteredItems.map((item) => (
                  <button
                    key={item.to + item.label}
                    type="button"
                    className="quick-search-option"
                    onClick={() => handleSelectJump(item.to)}
                  >
                    <span>{item.label}</span>
                    <span className="quick-search-tag">{item.tag}</span>
                  </button>
                ))
              )}
            </div>
          )}
        </div>

        <Link
          to="/progress"
          className="progress-pill"
          title="View your overall learning progress"
        >
          <span className="progress-pill-dot" aria-hidden="true" />
          <span>{metrics.overallPercent}% Mastery</span>
        </Link>

        <ThemeToggle theme={theme} onToggle={onToggleTheme} compact />
      </div>
    </header>
  );
}
