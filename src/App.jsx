import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import SortingLab from './pages/SortingLab';
import DataStructureLab from './pages/DataStructureLab';
import SearchingLab from './pages/SearchingLab';
import Progress from './pages/Progress';
import Settings from './pages/Settings';
import About from './pages/About';
import { ProgressProvider } from './context/ProgressContext';
import { useTheme } from './hooks/useTheme';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppShell() {
  const { theme, toggleTheme } = useTheme();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="app-shell">
      <ScrollToTop />
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <div className="main-container">
        <Navbar
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main className="page-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/sorting" element={<SortingLab />} />
            <Route path="/structures" element={<DataStructureLab />} />
            <Route path="/searching" element={<SearchingLab />} />
            <Route path="/progress" element={<Progress />} />
            <Route
              path="/settings"
              element={<Settings theme={theme} onToggleTheme={toggleTheme} />}
            />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ProgressProvider>
        <AppShell />
      </ProgressProvider>
    </BrowserRouter>
  );
}
