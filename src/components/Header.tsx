import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Lock, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useBrandSettings } from '../hooks/useCmsData';
import { BrandMark } from './BrandMark';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/solutions', label: 'Solutions', end: false },
  { to: '/applications', label: 'Applications', end: false },
  { to: '/portfolio', label: 'Portfolio', end: false },
  { to: '/technology', label: 'Technology', end: false },
  { to: '/founder', label: 'Founder', end: false },
  { to: '/insights', label: 'Insights', end: false },
  { to: '/contact', label: 'Contact', end: false },
];

export const Header: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { data: brand } = useBrandSettings();
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const motto = brand?.tagline || 'Technology That Connects. Solutions That Transform.';

  return (
    <header className="sticky top-0 z-40 bg-dark-section/95 backdrop-blur-sm border-b border-dark-outline-variant">
      <div className="border-b border-dark-outline-variant/60 bg-dark-surface-container-low/80">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-7 flex items-center justify-center">
          <p className="font-mono text-[10px] sm:text-[11px] font-medium tracking-[0.06em] text-info dark:text-cyan-accent truncate">
            {motto}
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-4">
        <Link
          to="/"
          title={`${brand?.brandName || 'DWP Solutions'} — ${motto}`}
          className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-accent rounded-md shrink-0 whitespace-nowrap"
        >
          <span className="w-9 h-9 rounded-md bg-dark-surface-container border border-dark-outline-variant flex items-center justify-center text-dark-on-surface shrink-0">
            <BrandMark className="w-5 h-5" />
          </span>
          <span className="font-headline text-[16px] font-bold tracking-tight text-dark-on-surface whitespace-nowrap">
            {brand?.brandName || 'DWP Solutions'}
          </span>
        </Link>

        <nav className="hidden xl:flex items-center gap-0.5" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `px-3 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-accent ${
                  isActive
                    ? 'bg-dark-surface-container text-dark-on-surface'
                    : 'text-dark-on-surface-variant hover:text-dark-on-surface hover:bg-dark-surface-container-low'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
            className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-dark-surface-container-low border border-dark-outline-variant text-dark-on-surface-variant hover:text-dark-on-surface hover:border-cyan-accent transition-colors cursor-pointer shrink-0"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <Link
            to="/admin"
            aria-label="Admin dashboard"
            title="Admin Console"
            className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-md bg-dark-surface-container-low border border-dark-outline-variant text-dark-on-surface-variant hover:text-cyan-accent hover:border-cyan-accent transition-colors shrink-0"
          >
            <Lock className="w-3.5 h-3.5" />
          </Link>
          <Link
            to="/contact"
            className="dwp-btn-sheen hidden sm:inline-flex items-center justify-center px-4 py-2 min-h-9 rounded-full bg-cyan-accent text-deep-navy hover:bg-electric-blue hover:text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-accent focus-visible:ring-offset-2 focus-visible:ring-offset-dark-section"
          >
            Start a Project
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="xl:hidden inline-flex items-center justify-center w-9 h-9 rounded-md bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant hover:border-cyan-accent transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="xl:hidden border-t border-dark-outline-variant bg-dark-surface-container-low px-4 py-4">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `px-4 py-2.5 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-dark-surface-container text-dark-on-surface'
                      : 'text-dark-on-surface-variant hover:text-dark-on-surface hover:bg-dark-surface-container/60'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/admin"
              className="px-4 py-2.5 rounded-md text-sm font-medium text-dark-on-surface-variant hover:text-cyan-accent hover:bg-dark-surface-container/60 flex items-center gap-2"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Admin Console</span>
            </Link>
            <Link
              to="/contact"
              className="mt-2 sm:hidden inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-cyan-accent text-deep-navy font-semibold text-sm"
            >
              Start a Project
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};
