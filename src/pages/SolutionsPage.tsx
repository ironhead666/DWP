import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { DomainIcon } from '../components/DomainIcon';
import { SapMesTopology } from '../components/SapMesTopology';
import { usePageMeta, usePublicSolutions } from '../hooks/useCmsData';
import { getAccentClasses } from '../lib/statusStyles';

export const SolutionsPage: React.FC = () => {
  const { data: solutions = [] } = usePublicSolutions();

  usePageMeta(
    'Solutions — DWP Solutions',
    'Explore enterprise solution capabilities across SAP ERP, MES, WMS, LIMS, ITSM, Business Application Development, System Integration, and Digital Transformation.'
  );

  return (
    <div className="panel-enter max-w-7xl w-full mx-auto px-4 md:px-6 py-12 flex flex-col gap-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-dark-outline-variant pb-6">
        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-xs text-info dark:text-cyan-accent">
            Core Solutions Directory
          </span>
          <h1 className="font-headline text-2xl md:text-3xl font-bold text-dark-on-surface">
            Enterprise Technology &amp; Digital Capabilities
          </h1>
          <p className="text-sm text-dark-on-surface-variant max-w-2xl">
            Structured solution domains aligning ERP systems, manufacturing operations, custom
            applications, and integration architecture.
          </p>
        </div>
        <span className="font-mono text-xs text-dark-outline tabular-nums shrink-0">
          {solutions.length} Published Domains
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
        {solutions.map((item, idx) => (
          <Link
            key={item.id}
            to={`/solutions/${item.slug}`}
            className="dwp-spotlight-card group bg-dark-surface-container-low border border-dark-outline-variant hover:border-cyan-accent rounded-xl p-6 flex flex-col justify-between gap-5"
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${getAccentClasses(
                    item.accentStyle
                  )}`}
                >
                  <DomainIcon name={item.iconKey} className="w-5 h-5" />
                </span>
                <span className="font-mono text-xs text-dark-outline tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              <h2 className="font-headline text-lg font-bold text-dark-on-surface group-hover:text-electric-blue dark:group-hover:text-cyan-accent transition-colors leading-snug">
                {item.title}
              </h2>
              <p className="text-sm text-dark-on-surface-variant leading-relaxed">
                {item.shortDescription}
              </p>
            </div>

            <div className="flex flex-col gap-3 pt-4 border-t border-dark-outline-variant">
              <ul className="flex flex-col gap-1.5">
                {(item.capabilities || []).slice(0, 3).map((cap) => (
                  <li key={cap} className="flex items-start gap-2 text-xs text-dark-on-surface">
                    <Check className="w-3.5 h-3.5 text-cyan-accent shrink-0 mt-0.5" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-electric-blue dark:text-cyan-accent pt-1">
                <span>View Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>

      <SapMesTopology />
    </div>
  );
};
