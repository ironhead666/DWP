import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { usePageMeta, usePublicPortfolio } from '../hooks/useCmsData';
import { getProjectTypeClasses } from '../lib/statusStyles';
import { PROJECT_TYPES } from '../types/cms';

export const PortfolioPage: React.FC = () => {
  const { data: projects = [] } = usePublicPortfolio();
  const [typeFilter, setTypeFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');

  usePageMeta(
    'Portfolio & Case Studies — DWP Solutions',
    'Case studies documenting personal projects, collaborative builds, professional contributions, and confidential architecture concepts.'
  );

  const categories = useMemo(() => {
    const set = new Set<string>(projects.map((p) => p.category));
    return ['All', ...Array.from(set).sort()];
  }, [projects]);

  const filtered = useMemo(
    () =>
      projects.filter((p) => {
        const matchType = typeFilter === 'All' || p.projectType === typeFilter;
        const matchCat = categoryFilter === 'All' || p.category === categoryFilter;
        return matchType && matchCat;
      }),
    [projects, typeFilter, categoryFilter]
  );

  return (
    <div className="panel-enter max-w-7xl w-full mx-auto px-4 md:px-6 py-12 flex flex-col gap-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-dark-outline-variant pb-6">
        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-xs text-info dark:text-cyan-accent">
            Case Studies &amp; Contributions
          </span>
          <h1 className="font-headline text-2xl md:text-3xl font-bold text-dark-on-surface">
            Portfolio &amp; Architecture Archive
          </h1>
          <p className="text-sm text-dark-on-surface-variant max-w-2xl">
            Every entry clearly distinguishes ownership scope: Personal Projects, Collaborative
            Work, Professional Contributions, and sanitized Confidential architectures.
          </p>
        </div>
        <span className="font-mono text-xs text-dark-outline tabular-nums shrink-0">
          {filtered.length} Projects
        </span>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTypeFilter('All')}
            className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
              typeFilter === 'All'
                ? 'bg-cyan-accent text-deep-navy border-cyan-accent'
                : 'bg-dark-surface-container-low text-dark-on-surface-variant border-dark-outline-variant hover:border-cyan-accent'
            }`}
          >
            All Types
          </button>
          {PROJECT_TYPES.map((pt) => (
            <button
              key={pt}
              type="button"
              onClick={() => setTypeFilter(pt)}
              className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                typeFilter === pt
                  ? 'bg-cyan-accent text-deep-navy border-cyan-accent'
                  : 'bg-dark-surface-container-low text-dark-on-surface-variant border-dark-outline-variant hover:border-cyan-accent'
              }`}
            >
              {pt}
            </button>
          ))}
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          aria-label="Filter by domain category"
          className="h-9 px-3 rounded-lg bg-dark-surface-container-low border border-dark-outline-variant text-xs text-dark-on-surface focus:border-cyan-accent focus:outline-none w-full md:w-auto"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat === 'All' ? 'All Domains' : cat}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-12 text-center">
          <p className="text-sm text-dark-on-surface-variant">
            No published case studies match the selected filters.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {filtered.map((proj) => (
            <Link
              key={proj.id}
              to={`/portfolio/${proj.slug}`}
              className="dwp-spotlight-card group bg-dark-surface-container-low border border-dark-outline-variant hover:border-cyan-accent rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <div className="aspect-[16/9] w-full overflow-hidden border-b border-dark-outline-variant bg-dark-surface-container">
                <ImageWithFallback
                  src={proj.imageUrl}
                  alt={proj.imageAlt || proj.title}
                  fallbackLabel={proj.title}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="font-mono text-xs text-dark-outline">{proj.category}</span>
                    <span
                      className={`font-mono text-[11px] font-medium px-2 py-0.5 rounded border ${getProjectTypeClasses(
                        proj.projectType
                      )}`}
                    >
                      {proj.projectType}
                    </span>
                  </div>
                  <h2 className="font-headline text-xl font-bold text-dark-on-surface group-hover:text-electric-blue dark:group-hover:text-cyan-accent transition-colors">
                    {proj.title}
                  </h2>
                  <p className="text-sm text-dark-on-surface-variant leading-relaxed">
                    {proj.description}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-4 pt-4 border-t border-dark-outline-variant">
                  <div className="flex flex-wrap gap-1.5">
                    {(proj.technologies || []).slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] px-2 py-0.5 rounded bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface-variant"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-electric-blue dark:text-cyan-accent shrink-0">
                    <span>Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};
