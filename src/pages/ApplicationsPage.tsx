import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, LayoutGrid, List, Search } from 'lucide-react';
import { DomainIcon } from '../components/DomainIcon';
import { usePageMeta, usePublicApplications } from '../hooks/useCmsData';
import { getAccentClasses, getApplicationStatusClasses } from '../lib/statusStyles';
import { APPLICATION_STATUSES } from '../types/cms';

export const ApplicationsPage: React.FC = () => {
  const { data: applications = [] } = usePublicApplications();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [techFilter, setTechFilter] = useState('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  usePageMeta(
    'Applications Directory — DWP Solutions',
    'Dynamic catalog of enterprise platforms, prototypes, and business applications with status, category, and technology filtering.'
  );

  const categories = useMemo(() => {
    const set = new Set<string>(applications.map((a) => a.category));
    return ['All', ...Array.from(set).sort()];
  }, [applications]);

  const technologies = useMemo(() => {
    const set = new Set<string>();
    applications.forEach((a) => (a.technologies || []).forEach((t) => set.add(t)));
    return ['All', ...Array.from(set).sort()];
  }, [applications]);

  const filtered = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return applications.filter((app) => {
      const matchSearch =
        !q ||
        app.name.toLowerCase().includes(q) ||
        app.summary.toLowerCase().includes(q) ||
        app.category.toLowerCase().includes(q) ||
        (app.technologies || []).some((t) => t.toLowerCase().includes(q));
      const matchCat = categoryFilter === 'All' || app.category === categoryFilter;
      const matchStatus = statusFilter === 'All' || app.status === statusFilter;
      const matchTech =
        techFilter === 'All' || (app.technologies || []).includes(techFilter);
      return matchSearch && matchCat && matchStatus && matchTech;
    });
  }, [applications, searchTerm, categoryFilter, statusFilter, techFilter]);

  return (
    <div className="panel-enter max-w-7xl w-full mx-auto px-4 md:px-6 py-12 flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-dark-outline-variant pb-6">
        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-xs text-info dark:text-cyan-accent">
            Applications Catalog
          </span>
          <h1 className="font-headline text-2xl md:text-3xl font-bold text-dark-on-surface">
            Dynamic Application Directory
          </h1>
          <p className="text-sm text-dark-on-surface-variant max-w-2xl">
            Enterprise concepts, internal tools, and software prototypes with transparent lifecycle
            status tracking.
          </p>
        </div>
        <span className="font-mono text-xs text-dark-outline tabular-nums shrink-0">
          {filtered.length} of {applications.length} Shown
        </span>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-4 flex flex-col lg:flex-row gap-3 items-stretch lg:items-center">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-4 h-4 text-dark-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search applications or stack..."
            aria-label="Search applications"
            className="w-full h-10 pl-9 pr-3 rounded-lg bg-dark-section border border-dark-outline-variant focus:border-cyan-accent focus:outline-none text-sm text-dark-on-surface placeholder:text-dark-outline"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 lg:w-auto">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            aria-label="Filter by category"
            className="h-10 px-3 rounded-lg bg-dark-section border border-dark-outline-variant focus:border-cyan-accent focus:outline-none text-sm text-dark-on-surface"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'All' ? 'All Categories' : cat}
              </option>
            ))}
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by status"
            className="h-10 px-3 rounded-lg bg-dark-section border border-dark-outline-variant focus:border-cyan-accent focus:outline-none text-sm text-dark-on-surface"
          >
            <option value="All">All Statuses</option>
            {APPLICATION_STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
          <select
            value={techFilter}
            onChange={(e) => setTechFilter(e.target.value)}
            aria-label="Filter by technology"
            className="h-10 px-3 rounded-lg bg-dark-section border border-dark-outline-variant focus:border-cyan-accent focus:outline-none text-sm text-dark-on-surface"
          >
            {technologies.map((tech) => (
              <option key={tech} value={tech}>
                {tech === 'All' ? 'All Technologies' : tech}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-1 self-end lg:self-auto">
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            aria-label="Grid view"
            className={`w-10 h-10 rounded-lg border flex items-center justify-center cursor-pointer transition-colors ${
              viewMode === 'grid'
                ? 'bg-dark-surface-container border-cyan-accent text-dark-on-surface'
                : 'border-dark-outline-variant text-dark-outline hover:text-dark-on-surface'
            }`}
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setViewMode('list')}
            aria-label="List view"
            className={`w-10 h-10 rounded-lg border flex items-center justify-center cursor-pointer transition-colors ${
              viewMode === 'list'
                ? 'bg-dark-surface-container border-cyan-accent text-dark-on-surface'
                : 'border-dark-outline-variant text-dark-outline hover:text-dark-on-surface'
            }`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-12 text-center flex flex-col items-center gap-3">
          <p className="text-base font-medium text-dark-on-surface">
            No applications match the active filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchTerm('');
              setCategoryFilter('All');
              setStatusFilter('All');
              setTechFilter('All');
            }}
            className="text-sm font-semibold text-electric-blue dark:text-cyan-accent hover:underline cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {filtered.map((app) => (
            <Link
              key={app.id}
              to={`/applications/${app.slug}`}
              className="dwp-spotlight-card group bg-dark-surface-container-low border border-dark-outline-variant hover:border-cyan-accent rounded-xl p-6 flex flex-col justify-between gap-5"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`w-11 h-11 rounded-lg flex items-center justify-center shrink-0 ${getAccentClasses(
                      app.accentStyle
                    )}`}
                  >
                    <DomainIcon name={app.iconKey} className="w-5 h-5" />
                  </span>
                  <div className="flex items-center gap-1.5 flex-wrap justify-end">
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-dark-surface-container text-dark-on-surface-variant border border-dark-outline-variant">
                      {app.categoryBadge || app.category}
                    </span>
                    <span
                      className={`font-mono text-[10px] font-medium px-2 py-0.5 rounded border ${getApplicationStatusClasses(
                        app.status
                      )}`}
                    >
                      {app.status}
                    </span>
                  </div>
                </div>
                <h2 className="font-headline text-lg font-bold text-dark-on-surface group-hover:text-electric-blue dark:group-hover:text-cyan-accent transition-colors">
                  {app.name}
                </h2>
                <p className="text-sm text-dark-on-surface-variant leading-relaxed">
                  {app.summary}
                </p>
              </div>
              <div className="flex flex-col gap-3 pt-4 border-t border-dark-outline-variant">
                <div className="flex flex-wrap gap-1.5">
                  {(app.technologies || []).slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] px-2 py-0.5 rounded bg-dark-surface-container text-dark-on-surface-variant border border-dark-outline-variant"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-electric-blue dark:text-cyan-accent">
                  <span>View Application Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map((app) => (
            <Link
              key={app.id}
              to={`/applications/${app.slug}`}
              className="group bg-dark-surface-container-low border border-dark-outline-variant hover:border-cyan-accent rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors"
            >
              <div className="flex items-start gap-4">
                <span
                  className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${getAccentClasses(
                    app.accentStyle
                  )}`}
                >
                  <DomainIcon name={app.iconKey} className="w-5 h-5" />
                </span>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="font-headline text-base font-bold text-dark-on-surface group-hover:text-electric-blue dark:group-hover:text-cyan-accent">
                      {app.name}
                    </h2>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface-variant">
                      {app.category}
                    </span>
                    <span
                      className={`font-mono text-[10px] font-medium px-2 py-0.5 rounded border ${getApplicationStatusClasses(
                        app.status
                      )}`}
                    >
                      {app.status}
                    </span>
                  </div>
                  <p className="text-sm text-dark-on-surface-variant">{app.summary}</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-cyan-accent shrink-0 self-end md:self-center" />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};
