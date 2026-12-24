import React from 'react';
import { Link } from 'react-router-dom';
import { useBrandSettings } from '../hooks/useCmsData';

export const Footer: React.FC = () => {
  const { data: brand } = useBrandSettings();

  return (
    <footer className="border-t border-dark-outline-variant bg-dark-section mt-12">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left text-[13px]">
          <span className="text-dark-on-surface font-medium">
            {brand?.footerCopyright || '© 2026 DWP Solutions · Dwi Prastanto. All Rights Reserved.'}
          </span>
          <span className="hidden sm:inline text-dark-outline-variant" aria-hidden="true">
            ·
          </span>
          <span className="text-dark-on-surface-variant">
            {brand?.tagline || 'Technology That Connects. Solutions That Transform.'}
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium">
          <Link
            to="/applications"
            className="text-dark-on-surface-variant hover:text-cyan-accent transition-colors whitespace-nowrap"
          >
            Applications
          </Link>
          <Link
            to="/portfolio"
            className="text-dark-on-surface-variant hover:text-cyan-accent transition-colors whitespace-nowrap"
          >
            Portfolio
          </Link>
          <Link
            to="/founder"
            className="text-dark-on-surface-variant hover:text-cyan-accent transition-colors whitespace-nowrap"
          >
            Founder
          </Link>
          <Link
            to="/brand"
            className="text-dark-on-surface-variant hover:text-cyan-accent transition-colors whitespace-nowrap"
          >
            Brand Identity
          </Link>
          <Link
            to="/contact"
            className="text-dark-on-surface-variant hover:text-cyan-accent transition-colors whitespace-nowrap"
          >
            Contact
          </Link>
          <Link
            to="/admin"
            className="text-dark-on-surface-variant hover:text-cyan-accent transition-colors whitespace-nowrap"
          >
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
};
