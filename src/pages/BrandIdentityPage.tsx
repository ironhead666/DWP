import React from 'react';
import { BrandMark } from '../components/BrandMark';

export const BrandIdentityPage: React.FC = () => {
  return (
    <div className="panel-enter max-w-5xl w-full mx-auto px-4 md:px-6 py-12 flex flex-col gap-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-dark-outline-variant pb-6">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-xs text-cyan-accent">Brand Identity System</span>
          <h1 className="font-headline text-2xl md:text-3xl font-bold text-dark-on-surface">
            DWP Solutions — Geometric Monogram &amp; Logo Variations
          </h1>
        </div>
        <span className="font-mono text-xs text-dark-on-surface-variant">
          Technology That Connects. Solutions That Transform.
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
        {/* 1. Primary Horizontal Logo (Dark) */}
        <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-6 flex flex-col justify-between gap-6">
          <span className="font-mono text-xs text-cyan-accent">01 · Primary Horizontal (Dark)</span>
          <div className="flex items-center gap-3.5 py-4">
            <BrandMark className="w-11 h-11 text-dark-on-surface shrink-0" strokeWidth={2.6} />
            <div className="flex flex-col">
              <span className="font-headline text-lg font-bold text-dark-on-surface tracking-tight leading-none">
                DWP SOLUTIONS
              </span>
              <span className="font-mono text-[11px] text-dark-on-surface-variant mt-1">
                Enterprise &amp; Digital Systems
              </span>
            </div>
          </div>
          <span className="text-[13px] text-dark-on-surface-variant">
            Primary navigation &amp; corporate headers
          </span>
        </div>

        {/* 2. Light Background Version */}
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 flex flex-col justify-between gap-6">
          <span className="font-mono text-xs text-light-secondary">02 · Light Background Version</span>
          <div className="flex items-center gap-3.5 py-4">
            <BrandMark
              className="w-11 h-11 text-deep-navy shrink-0"
              accentColor="#2563EB"
              strokeWidth={2.6}
            />
            <div className="flex flex-col">
              <span className="font-headline text-lg font-bold text-deep-navy tracking-tight leading-none">
                DWP SOLUTIONS
              </span>
              <span className="font-mono text-[11px] text-light-outline mt-1">
                Enterprise &amp; Digital Systems
              </span>
            </div>
          </div>
          <span className="text-[13px] text-light-on-surface-variant">
            Light-mode UI, documents &amp; print
          </span>
        </div>

        {/* 3. Stacked Logo */}
        <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-6 flex flex-col justify-between gap-4">
          <span className="font-mono text-xs text-cyan-accent">03 · Stacked Lockup</span>
          <div className="flex flex-col items-center text-center gap-2 py-2">
            <BrandMark className="w-14 h-14 text-dark-on-surface" strokeWidth={2.6} />
            <span className="font-headline text-base font-bold text-dark-on-surface">
              DWP SOLUTIONS
            </span>
            <span className="font-mono text-xs text-cyan-accent">Dwi Prastanto</span>
          </div>
          <span className="text-[13px] text-dark-on-surface-variant">
            Presentations &amp; brand cover slides
          </span>
        </div>

        {/* 4. Standalone Symbol */}
        <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-6 flex flex-col justify-between gap-4">
          <span className="font-mono text-xs text-cyan-accent">04 · Standalone DWP Symbol</span>
          <div className="flex items-center justify-center py-4">
            <div className="w-20 h-20 rounded-xl bg-dark-surface-container border border-dark-outline-variant flex items-center justify-center">
              <BrandMark className="w-12 h-12 text-dark-on-surface" strokeWidth={2.6} />
            </div>
          </div>
          <span className="text-[13px] text-dark-on-surface-variant">
            Connected D-W-P geometric integration mark
          </span>
        </div>

        {/* 5. Monochrome Version */}
        <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-6 flex flex-col justify-between gap-4">
          <span className="font-mono text-xs text-dark-on-surface-variant">
            05 · Monochrome Version
          </span>
          <div className="flex items-center gap-3.5 py-4">
            <BrandMark
              className="w-11 h-11 text-dark-on-surface shrink-0"
              accentColor="currentColor"
              strokeWidth={2.6}
            />
            <div className="flex flex-col">
              <span className="font-headline text-lg font-bold text-dark-on-surface tracking-tight leading-none">
                DWP SOLUTIONS
              </span>
              <span className="font-mono text-[11px] text-dark-on-surface-variant mt-1">
                Single-Ink Mark
              </span>
            </div>
          </div>
          <span className="text-[13px] text-dark-on-surface-variant">
            Single-color embossing &amp; watermarks
          </span>
        </div>

        {/* 6. Favicon / App Icon */}
        <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-6 flex flex-col justify-between gap-4">
          <span className="font-mono text-xs text-cyan-accent">06 · Favicon &amp; App Icons</span>
          <div className="flex items-end justify-center gap-5 py-4">
            <div className="w-16 h-16 rounded-xl bg-deep-navy border border-electric-blue flex items-center justify-center">
              <BrandMark className="w-10 h-10 text-white" strokeWidth={2.8} />
            </div>
            <div className="w-10 h-10 rounded-md bg-electric-blue flex items-center justify-center">
              <BrandMark className="w-6 h-6 text-white" strokeWidth={3} />
            </div>
            <div className="w-6 h-6 rounded-sm bg-deep-navy border border-cyan-accent flex items-center justify-center">
              <BrandMark className="w-4 h-4 text-white" strokeWidth={3.5} />
            </div>
          </div>
          <span className="text-[13px] text-dark-on-surface-variant">
            64px app tile, 32px &amp; 16px browser favicons
          </span>
        </div>
      </div>
    </div>
  );
};
