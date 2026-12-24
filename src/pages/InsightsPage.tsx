import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { usePageMeta, usePublicArticles } from '../hooks/useCmsData';
import { INSIGHT_CATEGORIES } from '../types/cms';

export const InsightsPage: React.FC = () => {
  const { data: articles = [] } = usePublicArticles();
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  usePageMeta(
    'Insights & Knowledge Hub — DWP Solutions',
    'Technical briefings and architecture articles covering SAP ERP, Manufacturing, Warehouse Management, LIMS, ITSM, Application Development, Integration, and Digital Transformation.'
  );

  const filtered = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return articles.filter((art) => {
      const matchCat = activeCategory === 'All' || art.category === activeCategory;
      const matchSearch =
        !q ||
        art.title.toLowerCase().includes(q) ||
        art.summary.toLowerCase().includes(q) ||
        (art.tags || []).some((t) => t.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });
  }, [articles, activeCategory, searchTerm]);

  return (
    <div className="panel-enter max-w-7xl w-full mx-auto px-4 md:px-6 py-12 flex flex-col gap-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-dark-outline-variant pb-6">
        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-xs text-info dark:text-cyan-accent">
            Knowledge Platform
          </span>
          <h1 className="font-headline text-2xl md:text-3xl font-bold text-dark-on-surface">
            Technical Insights &amp; Architecture Notes
          </h1>
          <p className="text-sm text-dark-on-surface-variant max-w-2xl">
            Practical patterns across enterprise ERP integration, manufacturing telemetry,
            warehouse accuracy, laboratory quality, and modern business software.
          </p>
        </div>
        <div className="relative w-full sm:w-64 shrink-0">
          <Search className="w-4 h-4 text-dark-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search articles..."
            aria-label="Search insights"
            className="w-full h-10 pl-9 pr-3 rounded-lg bg-dark-surface-container-low border border-dark-outline-variant focus:border-cyan-accent focus:outline-none text-sm text-dark-on-surface"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveCategory('All')}
          className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
            activeCategory === 'All'
              ? 'bg-cyan-accent text-deep-navy border-cyan-accent'
              : 'bg-dark-surface-container-low text-dark-on-surface-variant border-dark-outline-variant hover:border-cyan-accent'
          }`}
        >
          All Topics
        </button>
        {INSIGHT_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
              activeCategory === cat
                ? 'bg-cyan-accent text-deep-navy border-cyan-accent'
                : 'bg-dark-surface-container-low text-dark-on-surface-variant border-dark-outline-variant hover:border-cyan-accent'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-12 text-center">
          <p className="text-sm text-dark-on-surface-variant">
            No articles match your search or category filter.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {filtered.map((art) => (
            <Link
              key={art.id}
              to={`/insights/${art.slug}`}
              className="dwp-spotlight-card group bg-dark-surface-container-low border border-dark-outline-variant hover:border-cyan-accent rounded-xl p-6 flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono text-info dark:text-cyan-accent">{art.category}</span>
                  <span className="font-mono text-dark-outline">{art.readTime}</span>
                </div>
                <h2 className="font-headline text-lg font-bold text-dark-on-surface group-hover:text-electric-blue dark:group-hover:text-cyan-accent transition-colors leading-snug">
                  {art.title}
                </h2>
                <p className="text-sm text-dark-on-surface-variant leading-relaxed">
                  {art.summary}
                </p>
              </div>
              <div className="flex flex-col gap-3 pt-4 border-t border-dark-outline-variant">
                <div className="flex flex-wrap gap-1.5">
                  {(art.tags || []).slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10px] px-2 py-0.5 rounded bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface-variant"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-electric-blue dark:text-cyan-accent">
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};
