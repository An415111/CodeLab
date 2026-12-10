import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  BarChart3,
  Layers,
  Search,
  Award,
  Info,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
  Code2,
  X,
} from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const PRIMARY_LINKS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
];

const LAB_LINKS = [
  { to: '/sorting', label: 'Sorting Lab', icon: BarChart3 },
  { to: '/structures', label: 'Stack & Queue Lab', icon: Layers },
  { to: '/searching', label: 'Searching Lab', icon: Search },
];

const GENERAL_LINKS = [
  { to: '/progress', label: 'My Progress', icon: Award },
  { to: '/about', label: 'About CodeLab', icon: Info },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  theme,
  onToggleTheme,
}) {
  const renderLink = ({ to, label, icon: Icon, end }) => (
    <NavLink
      key={to}
      to={to}
      end={end}
      onClick={onCloseMobile}
      className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
      title={collapsed ? label : undefined}
    >
      <Icon size={18} aria-hidden="true" />
      <span className="nav-label">{label}</span>
    </NavLink>
  );

  return (
    <>
      <div
        className={`sidebar-backdrop${mobileOpen ? ' visible' : ''}`}
        onClick={onCloseMobile}
        aria-hidden="true"
      />
      <aside
        className={`sidebar${collapsed ? ' collapsed' : ''}${
          mobileOpen ? ' mobile-open' : ''
        }`}
        aria-label="Primary sidebar navigation"
      >
        <div>
          <div className="sidebar-header">
            <NavLink to="/" className="brand-link" onClick={onCloseMobile}>
              <div className="brand-mark" aria-hidden="true">
                <Code2 size={19} />
              </div>
              <div className="brand-text">
                <span className="brand-name">CodeLab</span>
                <span className="brand-sub">Learning Simulator</span>
              </div>
            </NavLink>

            <button
              type="button"
              className="icon-btn collapse-btn"
              onClick={onToggleCollapse}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              <PanelLeftClose size={16} />
            </button>

            {mobileOpen && (
              <button
                type="button"
                className="icon-btn mobile-menu-btn"
                onClick={onCloseMobile}
                aria-label="Close navigation menu"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <nav className="sidebar-nav">
            <div className="nav-group">{PRIMARY_LINKS.map(renderLink)}</div>

            <div className="nav-group">
              <div className="nav-section-label">Learning Labs</div>
              {LAB_LINKS.map(renderLink)}
            </div>

            <div className="nav-group">
              <div className="nav-section-label">Workspace</div>
              {GENERAL_LINKS.map(renderLink)}
            </div>
          </nav>
        </div>

        <div className="sidebar-footer">
          <div className="sidebar-footer-controls">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} compact={collapsed} />
            {collapsed && (
              <button
                type="button"
                className="icon-btn"
                onClick={onToggleCollapse}
                aria-label="Expand sidebar"
                title="Expand sidebar"
              >
                <PanelLeftOpen size={16} />
              </button>
            )}
          </div>

          <div className="sidebar-meta">
            <span className="sidebar-meta-badge">PromptWars × 7BLOCKS</span>
            <span>Version 1.0.0 • Client-Side Lab</span>
          </div>
        </div>
      </aside>
    </>
  );
}
