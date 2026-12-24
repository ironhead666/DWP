import React, { useMemo, useState } from 'react';
import { DomainIcon } from '../components/DomainIcon';
import { usePageMeta, usePublicTechnologies } from '../hooks/useCmsData';
import { TECH_CATEGORIES } from '../types/cms';

export const TechnologyPage: React.FC = () => {
  const { data: technologies = [] } = usePublicTechnologies();
  const [selectedCategory, setSelectedCategory] = useState('All');

  usePageMeta(
    'Technology Stack — DWP Solutions',
    'Enterprise systems, frontend/backend frameworks, databases, integration protocols, and security infrastructure used by DWP Solutions.'
  );

  const grouped = useMemo(() => {
    const map = new Map<string, typeof technologies>();
    for (const cat of TECH_CATEGORIES) {
      map.set(cat, []);
    }
    technologies.forEach((tech) => {
      const key = tech.category || 'Enterprise Core';
      const arr = map.get(key) || [];
      arr.push(tech);
      map.set(key, arr);
    });
    return Array.from(map.entries()).filter(
      ([cat, items]) => items.length > 0 && (selectedCategory === 'All' || cat === selectedCategory)
    );
  }, [technologies, selectedCategory]);

  const availableCategories = useMemo(() => {
    const set = new Set(technologies.map((t) => t.category));
    return ['All', ...TECH_CATEGORIES.filter((c) => set.has(c))];
  }, [technologies]);

  return (
    <div className="panel-enter max-w-7xl w-full mx-auto px-4 md:px-6 py-12 flex flex-col gap-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-dark-outline-variant pb-6">
        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-xs text-info dark:text-cyan-accent">
            Technology Ecosystem
          </span>
          <h1 className="font-headline text-2xl md:text-3xl font-bold text-dark-on-surface">
            Enterprise &amp; Application Technology Stack
          </h1>
          <p className="text-sm text-dark-on-surface-variant max-w-2xl">
            Core platforms, languages, databases, and identity infrastructure organized by
            architectural layer.
          </p>
        </div>
        <span className="font-mono text-xs text-dark-outline tabular-nums shrink-0">
          {technologies.length} Technologies
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {availableCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
              selectedCategory === cat
                ? 'bg-cyan-accent text-deep-navy border-cyan-accent'
                : 'bg-dark-surface-container-low text-dark-on-surface-variant border-dark-outline-variant hover:border-cyan-accent'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-10">
        {grouped.map(([category, items]) => (
          <section key={category} className="flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-dark-outline-variant pb-2">
              <h2 className="font-headline text-xl font-bold text-dark-on-surface">{category}</h2>
              <span className="font-mono text-xs text-dark-outline tabular-nums">
                {items.length}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
              {items.map((tech) => (
                <div
                  key={tech.id}
                  className={`rounded-xl border p-5 flex flex-col gap-3 transition-colors ${
                    tech.highlight
                      ? 'bg-dark-surface-container-low border-cyan-accent/40'
                      : 'bg-dark-surface-container-low border-dark-outline-variant'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border ${
                        tech.highlight
                          ? 'bg-cyan-accent/15 border-cyan-accent/40 text-info dark:text-cyan-accent'
                          : 'bg-dark-surface-container border-dark-outline-variant text-dark-on-surface'
                      }`}
                    >
                      <DomainIcon name={tech.iconKey} className="w-4 h-4" />
                    </span>
                    <span className="font-mono text-[10px] text-dark-outline">{tech.role}</span>
                  </div>
                  <h3 className="font-headline text-base font-bold text-dark-on-surface">
                    {tech.name}
                  </h3>
                  <p className="text-xs text-dark-on-surface-variant leading-relaxed">
                    {tech.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
